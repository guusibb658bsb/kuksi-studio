import { ClipboardList, Code2, PenTool, Rocket, Search, ShieldCheck, type LucideIcon } from 'lucide-react';
import type { ProcessId } from '../types/content';

export interface ProcessStepMeta {
  id: ProcessId;
  number: string;
  icon: LucideIcon;
}

export const processSteps: ProcessStepMeta[] = [
  { id: 'discovery', number: '01', icon: Search },
  { id: 'planning', number: '02', icon: ClipboardList },
  { id: 'design', number: '03', icon: PenTool },
  { id: 'development', number: '04', icon: Code2 },
  { id: 'testing', number: '05', icon: ShieldCheck },
  { id: 'launch', number: '06', icon: Rocket },
];
