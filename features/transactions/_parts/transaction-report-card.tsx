// Figma 16531:250898 — Compound card: Total Transaction + vertical separator + Report

import { TrendingDown, TrendingUp } from "lucide-react";
import { formatEURCompact, formatTrend } from "@/lib/utils/format";

type MonthRow = { month: string; ca: number };

function TotalTransactionSection({ months }: { months: MonthRow[] }) {
  const max = Math.max(...months.map((m) => m.ca), 1);
  const maxIdx = months.reduce((acc, m, i) => (m.ca === max ? i : acc), 0);
  const subtitle =
    months.length >= 8 ? "8 derniers mois complets" : `${months.length} mois disponibles`;

  return (
    <div className="flex min-w-0 flex-1 flex-col items-start justify-between gap-4 self-stretch xl:min-w-[280px]">
      <div className="flex w-full items-start px-4 md:px-6">
        <div className="flex flex-col gap-1 whitespace-nowrap">
          <p className="text-[18px] font-semibold leading-7 text-card-foreground">
            Chiffre d'affaires mensuel
          </p>
          <p className="text-[14px] font-normal leading-5 text-muted-foreground">{subtitle}</p>
        </div>
      </div>

      <div className="flex w-full flex-1 items-end gap-1.5 px-4 md:gap-[14px] md:px-6">
        {months.map((m, i) => {
          const height = Math.max(20, (m.ca / max) * 240);
          const isMax = i === maxIdx;
          return (
            <div
              key={`${m.month}-${i}`}
              className="flex min-w-0 flex-1 flex-col items-center gap-1.5"
            >
              <p className="w-full text-center text-[11px] font-semibold leading-4 text-card-foreground sm:text-[16px] sm:leading-6">
                {formatEURCompact(m.ca)}
              </p>
              <div
                className={`w-full rounded-[10px] ${isMax ? "bg-primary" : "bg-primary/20"}`}
                style={{ height }}
              />
              <p className="w-full text-center text-[12px] font-normal leading-5 text-card-foreground sm:text-[14px]">
                {m.month}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ReportPill({
  icon,
  refLabel,
  prevLabel,
  value,
}: {
  icon: React.ReactNode;
  refLabel: string;
  prevLabel: string;
  value: string;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-[8px] px-3 py-2">
      <div className="relative size-12">
        <div className="absolute inset-0 rounded-[6px] bg-primary/10" />
        <div className="absolute inset-0 flex items-center justify-center text-foreground">
          {icon}
        </div>
      </div>
      <div className="flex w-full flex-col items-center justify-center gap-0.5 whitespace-nowrap text-center">
        <p className="text-[13px] font-medium leading-5 text-card-foreground">{refLabel}</p>
        <p className="text-[12px] font-normal leading-4 text-muted-foreground">vs {prevLabel}</p>
        <p className="mt-1 text-[20px] font-medium leading-7 text-card-foreground">{value}</p>
      </div>
    </div>
  );
}

function trendIcon(n: number | null) {
  if (n === null || n >= 0) return <TrendingUp className="size-6" />;
  return <TrendingDown className="size-6" />;
}

function ReportSection({
  lastMonthCa,
  trendWeek,
  trendMonth,
  weekRefLabel,
  weekPrevLabel,
  monthRefLabel,
  monthPrevLabel,
}: {
  lastMonthCa: number;
  trendWeek: number | null;
  trendMonth: number | null;
  weekRefLabel: string;
  weekPrevLabel: string;
  monthRefLabel: string;
  monthPrevLabel: string;
}) {
  return (
    <div className="flex w-full shrink-0 flex-col gap-6 px-4 md:px-6 xl:h-[384px] xl:w-[340px] xl:min-w-[320px] xl:max-w-[340px] xl:gap-8">
      <div className="flex w-full items-start">
        <div className="flex flex-col gap-1 whitespace-nowrap">
          <p className="text-[18px] font-semibold leading-7 text-card-foreground">Évolution</p>
          <p className="text-[14px] font-normal leading-5 text-muted-foreground">
            {monthRefLabel} : {formatEURCompact(lastMonthCa)}
          </p>
        </div>
      </div>

      <div className="flex w-full items-center justify-between gap-2">
        <ReportPill
          icon={trendIcon(trendWeek)}
          refLabel={weekRefLabel}
          prevLabel={weekPrevLabel}
          value={formatTrend(trendWeek)}
        />
        <div className="h-[120px] w-px bg-border xl:h-[176px]" />
        <ReportPill
          icon={trendIcon(trendMonth)}
          refLabel={monthRefLabel}
          prevLabel={monthPrevLabel}
          value={formatTrend(trendMonth)}
        />
      </div>
    </div>
  );
}

export function TransactionReportCard({
  months,
  trendWeek,
  trendMonth,
  lastMonthCa,
  weekRefLabel,
  weekPrevLabel,
  monthRefLabel,
  monthPrevLabel,
}: {
  months: MonthRow[];
  trendWeek: number | null;
  trendMonth: number | null;
  lastMonthCa: number;
  weekRefLabel: string;
  weekPrevLabel: string;
  monthRefLabel: string;
  monthPrevLabel: string;
}) {
  return (
    <div className="flex flex-col items-stretch gap-6 overflow-clip rounded-[14px] border border-border bg-card py-6 shadow-sm xl:flex-row xl:items-start xl:gap-4">
      <TotalTransactionSection months={months} />
      <div className="mx-4 h-px bg-border md:mx-6 xl:mx-0 xl:h-[336px] xl:w-px xl:self-center" />
      <ReportSection
        lastMonthCa={lastMonthCa}
        trendWeek={trendWeek}
        trendMonth={trendMonth}
        weekRefLabel={weekRefLabel}
        weekPrevLabel={weekPrevLabel}
        monthRefLabel={monthRefLabel}
        monthPrevLabel={monthPrevLabel}
      />
    </div>
  );
}
