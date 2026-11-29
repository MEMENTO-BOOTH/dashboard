import { InitialsAvatar } from "@/components/ui/initials-avatar";
import { alertMeta, formatCA, formatRelativeActivity, papierColor } from "../lib/format";
import type { BorneTableRow } from "../schemas";
import { BorneSummaryDialog } from "./borne-summary-dialog";
import { ProgressBar } from "./progress-bar";

export function MobileRow({ row, showCa = true }: { row: BorneTableRow; showCa?: boolean }) {
  const alert = row.alert ? alertMeta(row.alert) : null;
  const AlertIcon = alert?.icon;
  const percent =
    row.feuillesRestantes === null
      ? 0
      : Math.min(100, Math.max(0, Math.round((row.feuillesRestantes / row.feuillesMax) * 100)));

  return (
    <div className="flex flex-col gap-2 border-t border-border px-4 py-3">
      <div className="flex items-center gap-3">
        <InitialsAvatar
          name={row.name}
          logoUrl={row.logoUrl}
          className="size-9 shrink-0 rounded-full text-[13px]"
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <p className="truncate text-[14px] font-medium leading-5 text-foreground">{row.name}</p>
          <p className="truncate text-[13px] leading-5 text-muted-foreground">
            {row.subtitle} ·{" "}
            <span suppressHydrationWarning>{formatRelativeActivity(row.lastActivityAt)}</span>
          </p>
        </div>
        {showCa ? (
          <span className="shrink-0 text-[14px] font-medium leading-5 text-foreground">
            {formatCA(row.caToday)}
          </span>
        ) : null}
        <BorneSummaryDialog id={row.id} name={row.name} logoUrl={row.logoUrl} />
      </div>
      <div className="flex items-center gap-3 pl-12">
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          {alert && AlertIcon ? (
            <>
              <AlertIcon className="size-4 shrink-0 text-foreground" />
              <span className="truncate text-[13px] leading-5 text-foreground">{alert.label}</span>
            </>
          ) : (
            <span className="text-[13px] leading-5 text-muted-foreground">Aucune alerte</span>
          )}
        </div>
        <div className="w-16 shrink-0">
          <ProgressBar value={percent} color={papierColor(percent)} />
        </div>
        <span className="w-9 shrink-0 text-right text-[13px] leading-5 text-foreground">
          {percent}%
        </span>
      </div>
    </div>
  );
}
