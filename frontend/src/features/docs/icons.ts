import { BookOpen, CircleHelp, MonitorPlay, Rocket, ShieldCheck, Workflow, Info, type LucideIcon } from "lucide-react";

export const ICONS: Record<string, LucideIcon> = {
  "getting-started": Rocket,
  overview: Info,
  concepts: BookOpen,
  workflow: Workflow,
  approvals: ShieldCheck,
  "demo-guide": MonitorPlay,
  faq: CircleHelp,
};
