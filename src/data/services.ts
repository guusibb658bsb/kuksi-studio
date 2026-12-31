import {
  Briefcase,
  Globe,
  Layers,
  MousePointerClick,
  PenTool,
  RefreshCw,
  Smartphone,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceId } from '../types/content';

export interface ServiceMeta {
  id: ServiceId;
  number: string;
  icon: LucideIcon;
}

export const services: ServiceMeta[] = [
  { id: 'website-development', number: '01', icon: Globe },
  { id: 'landing-page-development', number: '02', icon: MousePointerClick },
  { id: 'ui-ux-design', number: '03', icon: PenTool },
  { id: 'business-websites', number: '04', icon: Briefcase },
  { id: 'website-redesign', number: '05', icon: RefreshCw },
  { id: 'responsive-web-design', number: '06', icon: Smartphone },
  { id: 'digital-solutions', number: '07', icon: Layers },
  { id: 'website-maintenance', number: '08', icon: Wrench },
];

export function getService(id: string | null | undefined): ServiceMeta | undefined {
  return services.find((service) => service.id === id);
}
