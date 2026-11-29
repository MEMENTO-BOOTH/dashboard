"use client";

// Figma 39551:18018 — Compound card "Total Transaction + Report" for a specific borne

import { TrendingDown, TrendingUp } from "lucide-react";
import { useState } from "react";
import { formatEURCompact, formatTrend } from "@/lib/utils/format";

type Row = { label: string; ca: number };
type Period = "month" | "week";

function TotalTransactionSection({
  rows,
  period,
  onPeriod,
}: {
  rows: Row[];
  period: Period;
  onPeriod: (p: Period) => void;
}) {
  const max = Math.max(...rows.map((m) => m.ca), 1);
  const maxIdx = rows.reduce((acc, m, i) => (m.ca === max ? i : acc), 0);
  const subtitle =
    period === "month"
      ? rows.length >= 8
        ? "8 derniers mois complets"
        : `${rows.length} mois disponibles`
      : rows.length >= 8
        ? "8 dernières semaines complètes"
        : `${rows.length} semaines disponibles`;

  return (
    <div className="flex min-w-0 flex-1 flex-col items-start justify-between gap-4 self-stretch lg:min-w-[280px]">
      <div className="flex w-full items-start justify-between px-6">
        <div className="flex flex-col gap-1 whitespace-nowrap">
          <p className="text-[18px] font-semibold leading-7 text-card-foreground">
            Chiffre d'affaires
          </p>
          <p className="text-[14px] font-normal leading-5 text-muted-foreground">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-[10px] border border-input bg-muted/30 p-1">
            <button
              type="button"
              onClick={() => onPeriod("month")}
              className={`rounded-[6px] px-2.5 py-1 text-[12px] font-medium leading-4 transition-colors ${
                period === "month"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Mois
            </button>
            <button
              type="button"
              onClick={() => onPeriod("week")}
              className={`rounded-[6px] px-2.5 py-1 text-[12px] font-medium leading-4 transition-colors ${
                period === "week"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Semaine
            </button>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-1 items-end gap-1.5 px-4 md:gap-[14px] md:px-6">
        {rows.map((m, i) => {
          const height = Math.max(20, (m.ca / max) * 240);
          const isMax = i === maxIdx;
          return (
            <div
              key={`${period}-${m.label}-${i}`}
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
                {m.label}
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
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-[8px] px-2 py-2">
      <div className="relative size-12">
        <div className="absolute inset-0 rounded-[6px] bg-primary/10" />
        <div className="absolute inset-0 flex items-center justify-center text-foreground">
          {icon}
        </div>
      </div>
      <div className="flex w-full flex-col items-center justify-center gap-1 whitespace-nowrap text-center">
        <p className="text-[14px] font-normal leading-5 text-muted-foreground">{label}</p>
        <p className="text-[20px] font-medium leading-7 text-card-foreground">{value}</p>
      </div>
    </div>
  );
}

function trendIcon(n: number | null) {
  if (n === null || n >= 0) return <TrendingUp className="size-6" />;
  return <TrendingDown className="size-6" />;
}

function ReportSection({
  period,
  lastWeekCa,
  lastMonthCa,
  trendWeek,
  trendMonth,
}: {
  period: Period;
  lastWeekCa: number;
  lastMonthCa: number;
  trendWeek: number | null;
  trendMonth: number | null;
}) {
  const subtitle =
    period === "month"
      ? `Mois dernier : ${formatEURCompact(lastMonthCa)}`
      : `Semaine dernière : ${formatEURCompact(lastWeekCa)}`;

  return (
    <div className="flex w-full shrink-0 flex-col gap-6 px-4 md:px-6 lg:h-[384px] lg:w-[340px] lg:min-w-[320px] lg:max-w-[340px] lg:gap-8">
      <div className="flex w-full items-start">
        <div className="flex flex-col gap-1 whitespace-nowrap">
          <p className="text-[18px] font-semibold leading-7 text-card-foreground">Synthèse</p>
          <p className="text-[14px] font-normal leading-5 text-muted-foreground">{subtitle}</p>
        </div>
      </div>

      <div className="flex w-full items-center justify-between gap-2">
        <ReportPill
          icon={trendIcon(trendWeek)}
          label="Semaine dernière"
          value={formatTrend(trendWeek)}
        />
        <div className="h-[120px] w-px shrink-0 bg-border lg:h-[176px]" />
        <ReportPill
          icon={trendIcon(trendMonth)}
          label="Mois dernier"
          value={formatTrend(trendMonth)}
        />
      </div>
    </div>
  );
}

export function BorneTransactionsChart({
  months,
  weeks,
  trendWeek,
  trendMonth,
  lastWeekCa,
  lastMonthCa,
}: {
  months: Row[];
  weeks: Row[];
  trendWeek: number | null;
  trendMonth: number | null;
  lastWeekCa: number;
  lastMonthCa: number;
}) {
  const [period, setPeriod] = useState<Period>("month");
  const rows = period === "month" ? months : weeks;

  return (
    <div className="flex flex-col items-stretch gap-6 overflow-clip rounded-[14px] border border-border bg-card py-6 shadow-sm lg:flex-row lg:items-start lg:gap-4">
      <TotalTransactionSection rows={rows} period={period} onPeriod={setPeriod} />
      <div className="mx-4 h-px bg-border md:mx-6 lg:mx-0 lg:h-[336px] lg:w-px lg:self-center" />
      <ReportSection
        period={period}
        lastWeekCa={lastWeekCa}
        lastMonthCa={lastMonthCa}
        trendWeek={trendWeek}
        trendMonth={trendMonth}
      />
    </div>
  );
}
