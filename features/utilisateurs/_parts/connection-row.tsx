import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { InitialsAvatar } from "@/components/ui/initials-avatar";
import type { Connection } from "../schemas";

export function ConnectionRow({ c }: { c: Connection }) {
  return (
    <Link
      href={`/parc/bornes/${c.borne_id}`}
      className="grid h-14 grid-cols-[minmax(0,1fr)_110px_24px] items-center gap-2 border-t border-border px-4 md:grid-cols-[1fr_160px_40px] md:gap-0 md:px-6 transition-colors hover:bg-accent"
    >
      <div className="flex min-w-0 items-center gap-3">
        <InitialsAvatar
          name={c.borne_nom}
          logoUrl={c.borne_logo}
          className="size-9 shrink-0 rounded-full text-[13px]"
        />
        <p className="truncate text-[14px] font-medium leading-5 text-foreground">{c.borne_nom}</p>
      </div>
      <span className="truncate text-[13px] leading-5 text-muted-foreground md:text-[14px]">
        {c.last_seen}
      </span>
      <ChevronRight className="size-4 text-muted-foreground" />
    </Link>
  );
}
