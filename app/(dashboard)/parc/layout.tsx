import { ParcSidebar } from "@/features/parc";

export default function ParcLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="-m-4 flex h-[calc(100%+32px)] flex-col md:-m-6 md:h-[calc(100%+48px)] md:flex-row">
      <ParcSidebar />
      <div className="min-w-0 flex-1 overflow-auto p-4 md:p-6">{children}</div>
    </div>
  );
}
