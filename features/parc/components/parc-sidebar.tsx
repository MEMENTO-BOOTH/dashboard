"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { parcNav } from "@/config/parc";
import { cn } from "@/lib/utils/cn";

export function ParcSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-border bg-background md:h-full md:w-[240px] md:border-r md:border-b-0">
      <div className="hidden h-12 items-center border-b border-border px-4 md:flex">
        <p className="text-[14px] font-semibold leading-5 text-foreground">Mon parc</p>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-2 py-2 md:flex-1 md:flex-col md:gap-0.5 md:overflow-y-auto md:px-0 md:py-3">
        {parcNav.flatMap((section) =>
          section.items.map((item) => {
            const isActive =
              item.href === section.href ? pathname.startsWith(item.href) : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex h-8 shrink-0 items-center whitespace-nowrap rounded-[6px] px-3 text-[13px] transition-all md:mx-2 md:h-7",
                  isActive
                    ? "bg-foreground/10 font-medium text-foreground"
                    : "text-muted-foreground hover:bg-foreground/10 hover:text-foreground",
                )}
              >
                {item.title}
              </Link>
            );
          }),
        )}
      </nav>
    </aside>
  );
}
