import { useCallback, useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import type { ProjectMediaItem } from '../../types/content';
import { useI18n } from '../../i18n/I18nProvider';
import { cn } from '../../utils/cn';
import { Modal } from '../Modal/Modal';
import './ProjectGallery.css';

interface ProjectGalleryProps {
  images: ProjectMediaItem[];
  title: string;
}

const EMPTY_SLOTS = ['01', '02', '03'];

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const { t } = useI18n();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [portraits, setPortraits] = useState<Record<string, boolean>>({});
  const markPortrait = useCallback((src: string, img: HTMLImageElement) => {
    if (img.naturalHeight > img.naturalWidth) {
      setPortraits((current) => (current[src] ? current : { ...current, [src]: true }));
    }
  }, []);
  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((current) => (current === null ? null : (current - 1 + images.length) % images.length));
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current === null ? null : (current + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, showPrev, showNext]);

  if (images.length === 0) {
    return (
      <div className="project-gallery project-gallery--empty">
        {EMPTY_SLOTS.map((slot, index) => (
          <div key={slot} className={cn('project-gallery__slot', index === 0 && 'project-gallery__slot--wide')} aria-hidden="true">
            <span className="project-gallery__slot-num">{slot}</span>
            <span className="project-gallery__slot-icon">
              <Camera size={22} strokeWidth={1.5} />
            </span>
            <span className="project-gallery__slot-label">{t.projects.common.screenshotsPending}</span>
          </div>
        ))}
        <p className="project-gallery__note">{t.projects.common.galleryNote}</p>
      </div>
    );
  }

  const activeImage = activeIndex !== null ? images[activeIndex] : null;

  return (
    <>
      <div className="project-gallery">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            className={cn(
              'project-gallery__item',
              index === 0 && images.length > 1 && 'project-gallery__item--wide',
              portraits[image.src] && 'project-gallery__item--portrait',
            )}
            onClick={() => setActiveIndex(index)}
            aria-label={`${t.projects.common.openImage}: ${title} — ${index + 1}`}
          >
            <img
              src={image.src}
              alt={`${title} — ${t.projects.common.imageAlt} ${index + 1}`}
              loading="lazy"
              decoding="async"
              width={1600}
              height={1000}
              onLoad={(event) => markPortrait(image.src, event.currentTarget)}
            />
            <span className="project-gallery__overlay" aria-hidden="true">
              <span className="project-gallery__zoom">
                <ZoomIn size={18} strokeWidth={1.8} />
              </span>
              <span className="project-gallery__caption">
                {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </span>
            </span>
          </button>
        ))}
      </div>

      <Modal open={activeIndex !== null} onClose={closeLightbox} size="full" ariaLabel={`${title} — ${t.projects.common.gallery}`}>
        {activeImage && activeIndex !== null && (
          <div className="gallery-lightbox">
            <img src={activeImage.src} alt={`${title} — ${t.projects.common.imageAlt} ${activeIndex + 1}`} className="gallery-lightbox__img" />
            <div className="gallery-lightbox__bar">
              <p className="gallery-lightbox__counter" aria-live="polite">
                {String(activeIndex + 1).padStart(2, '0')} {t.projects.common.imageCounter} {String(images.length).padStart(2, '0')}
              </p>
              <div className="gallery-lightbox__controls">
                <button type="button" onClick={showPrev} aria-label={t.projects.common.prevImage} className="gallery-lightbox__btn">
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button type="button" onClick={showNext} aria-label={t.projects.common.nextImage} className="gallery-lightbox__btn">
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
