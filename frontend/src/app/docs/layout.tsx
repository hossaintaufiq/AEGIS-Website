import { Shell, wrap } from "@/components/layout";
import { Sidebar } from "@/features/docs/sidebar";
import { cn } from "@/lib/utils";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell>
      <div className={cn(wrap, "grid grid-cols-[minmax(0,1fr)] gap-10 py-10 lg:grid-cols-[15rem_minmax(0,1fr)]")}>
        <Sidebar />
        <div>{children}</div>
      </div>
    </Shell>
  );
}
