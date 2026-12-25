import { Shell } from "@/components/layout";
import { Sidebar } from "@/features/docs/sidebar";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell>
      <div className="border-b">
        <div className="mx-auto grid max-w-[88rem] grid-cols-[minmax(0,1fr)] lg:grid-cols-[17rem_minmax(0,1fr)]">
          <Sidebar />
          <div className="min-h-[70svh] px-4 py-8 sm:px-8 lg:px-12 lg:py-12">{children}</div>
        </div>
      </div>
    </Shell>
  );
}
