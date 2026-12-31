/**
 * Cloudflare Worker entry for the Sites deployment.
 * - Serves the Vite build from env.ASSETS.
 * - Falls back to index.html for client-side routes.
 * - Rewrites Open Graph / Twitter meta tags per route, so messengers
 *   (Telegram, WhatsApp) show the right title, description and image.
 * - POST /api/lead sends a Telegram alert about a new request to the owner.
 *   Needs the Worker secrets TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID.
 */

const DEFAULT_IMAGE = '/og-cover.png';

const ROUTE_META = {
  '/': {
    title: 'KUKSI STUDIO — веб-разработчик и дизайнер | Сайты и цифровые продукты',
    description:
      'KUKSI STUDIO — независимый веб-разработчик и дизайнер. Создаю сайты, интерфейсы и цифровые продукты для бизнеса и образования. Turning Ideas Into Digital Reality.',
  },
  '/about': {
    title: 'Обо мне — KUKSI STUDIO',
    description:
      'KUKSI STUDIO — независимый веб-разработчик и дизайнер. Мой подход к дизайну, разработке и созданию цифровых продуктов.',
  },
  '/portfolio': {
    title: 'Портфолио — KUKSI STUDIO',
    description:
      'Избранные проекты KUKSI STUDIO: сайт гимназии №10 с электронным журналом, премиальный сайт кафе SHAFRAN и сайт развлекательного комплекса IRBIS.',
  },
  '/portfolio/gymnasium-10': {
    title: 'Гимназия №10 — образовательный сайт и электронный журнал | KUKSI STUDIO',
    description:
      'Кейс KUKSI STUDIO: сайт гимназии №10 с электронным журналом, оценками, расписанием и мобильной версией.',
    image: '/og-gymnasium-10.jpg',
  },
  '/portfolio/shafran': {
    title: 'SHAFRAN — сайт кафе азиатской и восточной кухни | KUKSI STUDIO',
    description:
      'Кейс KUKSI STUDIO: премиальный сайт кафе SHAFRAN с меню, галереей блюд, филиалами и бронированием через WhatsApp.',
    image: '/og-shafran.jpg',
  },
  '/portfolio/irbis': {
    title: 'IRBIS — сайт ледового катка и летней площадки «Тропикана» | KUKSI STUDIO',
    description:
      'Кейс KUKSI STUDIO: сайт развлекательного комплекса IRBIS с ценами, расписанием, галереей, новостями и заявкой для администрации.',
    image: '/og-irbis.jpg',
  },
  '/services': {
    title: 'Услуги — KUKSI STUDIO',
    description:
      'Разработка сайтов и лендингов, UI/UX-дизайн, бизнес-сайты, редизайн, адаптивная вёрстка, цифровые решения и поддержка сайтов.',
  },
  '/process': {
    title: 'Этапы разработки — KUKSI STUDIO',
    description:
      'Как KUKSI STUDIO создаёт цифровые продукты: исследование, планирование, UI/UX-дизайн, разработка, тестирование и запуск.',
  },
  '/contact': {
    title: 'Контакты и заявка — KUKSI STUDIO',
    description:
      'Свяжитесь со студией KUKSI STUDIO: Telegram @kuksihub, email delfinvitamin@gmail.com. Заявка на разработку сайта или цифрового продукта.',
  },
  '/blog': {
    title: 'Блог — KUKSI STUDIO',
    description:
      'Полезные статьи о сайтах, дизайне и цифровых продуктах для бизнеса и образования в Казахстане.',
  },
  '/blog/skolko-stoit-sait-2026': {
    title: 'Сколько стоит сайт в Казахстане в 2026 году — KUKSI STUDIO',
    description:
      'Из чего складывается цена сайта, средние цены в тенге и как сэкономить без потери качества.',
  },
  '/blog/zachem-biznesu-sait': {
    title: 'Зачем бизнесу сайт и что на нём должно быть — KUKSI STUDIO',
    description:
      'Сайт как витрина 24/7: что показать клиенту, какие ошибки встречаются чаще всего и с чего начать.',
  },
  '/404': {
    title: 'Страница не найдена — KUKSI STUDIO',
    description: 'Такой страницы нет. Вернитесь на главную KUKSI STUDIO или посмотрите портфолио.',
  },
};

const IMAGE_ALT = 'KUKSI STUDIO — Turning Ideas Into Digital Reality.';

// Other origins that may call POST /api/lead: the GitHub Pages copy of the site.
const EXTRA_ORIGINS = new Set(['https://guusibb658bsb.github.io']);

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      ...extraHeaders,
    },
  });
}

function corsHeaders(origin) {
  if (!origin) return {};
  return {
    'access-control-allow-origin': origin,
    'access-control-allow-methods': 'POST, OPTIONS',
    'access-control-allow-headers': 'content-type, accept',
    'access-control-max-age': '86400',
    vary: 'Origin',
  };
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setMeta(html, attr, key, content) {
  const safeKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(<meta\\s+${attr}="${safeKey}"\\s+content=")[^"]*("\\s*/?>)`, 'i');
  return html.replace(pattern, `$1${escapeAttr(content)}$2`);
}

function renderMeta(html, url) {
  const normalizedPath = url.pathname.replace(/\/+$/, '') || '/';
  const meta = ROUTE_META[normalizedPath];
  if (!meta) return html;

  const pageUrl = normalizedPath === '/' ? `${url.origin}/` : `${url.origin}${normalizedPath}`;
  const imageUrl = `${url.origin}${meta.image || DEFAULT_IMAGE}`;

  let result = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(meta.title)}</title>`);
  result = result.replace(
    /(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/i,
    `$1${escapeAttr(pageUrl)}$2`,
  );

  result = setMeta(result, 'name', 'description', meta.description);
  result = setMeta(result, 'property', 'og:title', meta.title);
  result = setMeta(result, 'property', 'og:description', meta.description);
  result = setMeta(result, 'property', 'og:url', pageUrl);
  result = setMeta(result, 'property', 'og:image', imageUrl);
  result = setMeta(result, 'property', 'og:image:alt', IMAGE_ALT);
  result = setMeta(result, 'name', 'twitter:title', meta.title);
  result = setMeta(result, 'name', 'twitter:description', meta.description);
  result = setMeta(result, 'name', 'twitter:image', imageUrl);
  result = setMeta(result, 'name', 'twitter:image:alt', IMAGE_ALT);

  return result;
}

async function storeLead(env, lead) {
  if (!env.DB) return false;
  try {
    await env.DB.prepare(
      'CREATE TABLE IF NOT EXISTS leads (id INTEGER PRIMARY KEY AUTOINCREMENT, created_at TEXT NOT NULL, name TEXT NOT NULL, contact TEXT NOT NULL, company TEXT, project_type TEXT, budget TEXT, message TEXT)',
    ).run();
    await env.DB.prepare(
      'INSERT INTO leads (created_at, name, contact, company, project_type, budget, message) VALUES (?, ?, ?, ?, ?, ?, ?)',
    )
      .bind(new Date().toISOString(), lead.name, lead.contact, lead.company, lead.projectType, lead.budget, lead.message)
      .run();
    return true;
  } catch (error) {
    console.log('lead storage failed', error && error.message ? error.message : 'unknown');
    return false;
  }
}

async function handleLead(request, env) {
  const origin = request.headers.get('origin');
  let allowedOrigin = '';
  if (origin) {
    try {
      const originUrl = new URL(origin);
      const sameHost = originUrl.host === new URL(request.url).host;
      if (!sameHost && !EXTRA_ORIGINS.has(originUrl.origin)) {
        return json({ ok: false, error: 'forbidden' }, 403);
      }
      allowedOrigin = origin;
    } catch {
      return json({ ok: false, error: 'forbidden' }, 403);
    }
  }
  const cors = corsHeaders(allowedOrigin);
  const respond = (data, status = 200) => json(data, status, cors);

  // CORS preflight from the GitHub Pages origin.
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: cors });
  }
  if (request.method !== 'POST') {
    return respond({ ok: false, error: 'method_not_allowed' }, 405);
  }

  const token = (env.TELEGRAM_BOT_TOKEN || '').trim();
  const chatId = (env.TELEGRAM_CHAT_ID || '').trim();
  if (!token || !chatId) {
    return respond({ ok: false, error: 'not_configured' }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return respond({ ok: false, error: 'bad_request' }, 400);
  }
  if (!body || typeof body !== 'object') {
    return respond({ ok: false, error: 'bad_request' }, 400);
  }

  const clean = (value, max) => String(value ?? '').trim().slice(0, max);

  // Honeypot: real visitors never fill this field. Report success and stay silent.
  if (clean(body.website, 200)) {
    return respond({ ok: true, skipped: true });
  }

  const name = clean(body.name, 120);
  const contact = clean(body.contact, 200);
  if (name.length < 2 || contact.length < 3) {
    return respond({ ok: false, error: 'bad_request' }, 400);
  }

  const lines = [
    'Новая заявка с сайта KUKSI STUDIO',
    '',
    `Имя: ${name}`,
    `Компания: ${clean(body.company, 160) || '—'}`,
    `Контакт: ${contact}`,
    `Тип проекта: ${clean(body.projectType, 80) || '—'}`,
    `Бюджет: ${clean(body.budget, 80) || '—'}`,
    '',
    'Сообщение:',
    clean(body.message, 2500) || '—',
  ];
  const text = lines.join('\n').slice(0, 3900);

  // Backup copy in D1 (when the database binding is present). Errors never block delivery.
  const stored = await storeLead(env, {
    name,
    contact,
    company: clean(body.company, 160),
    projectType: clean(body.projectType, 80),
    budget: clean(body.budget, 80),
    message: clean(body.message, 2500),
  });

  try {
    const telegram = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!telegram.ok) {
      let reason = '';
      try {
        const data = await telegram.json();
        reason = String(data?.description || '').slice(0, 160);
      } catch {
        // ignore unreadable body
      }
      console.log('telegram sendMessage failed', telegram.status, reason);
      // The lead is already saved in D1. Report success so the visitor does not
      // resend it; the owner still sees it in the database.
      if (stored) return respond({ ok: true, stored, telegram: false });
      return respond({ ok: false, error: 'telegram_failed', status: telegram.status, reason }, 502);
    }
    return respond({ ok: true, stored, telegram: true });
  } catch {
    console.log('telegram request failed');
    if (stored) return respond({ ok: true, stored, telegram: false });
    return respond({ ok: false, error: 'telegram_failed' }, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/lead') {
      return handleLead(request, env);
    }

    if (url.pathname.startsWith('/api/')) {
      return json({ error: 'Not found' }, 404);
    }

    let response = await env.ASSETS.fetch(request);

    if (response.status === 404 && (request.method === 'GET' || request.method === 'HEAD')) {
      const acceptsHtml = (request.headers.get('accept') || '').includes('text/html');
      const looksLikeAsset = /\.[a-z0-9]+$/i.test(url.pathname);
      if (acceptsHtml || !looksLikeAsset) {
        // Fetch "/" rather than "/index.html": the asset layer redirects
        // /index.html to / with a 307, which would change the browser URL.
        // Fetching "/" returns the same index.html with a direct 200.
        const fallbackUrl = new URL(request.url);
        fallbackUrl.pathname = '/';
        fallbackUrl.search = '';
        response = await env.ASSETS.fetch(new Request(fallbackUrl.toString(), request));
      }
    }

    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    if (request.method === 'GET' && response.ok && contentType.includes('text/html')) {
      const html = await response.text();
      return new Response(renderMeta(html, url), {
        status: response.status,
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'public, max-age=0, must-revalidate',
        },
      });
    }

    return response;
  },
};
