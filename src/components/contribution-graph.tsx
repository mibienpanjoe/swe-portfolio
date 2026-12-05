"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/providers";
import { ui } from "@/lib/content";
import type { ContributionData, ContributionDay } from "@/lib/github";

const levelClasses = [
  "bg-neutral-200 dark:bg-neutral-800",
  "bg-neutral-400 dark:bg-neutral-600",
  "bg-neutral-500 dark:bg-neutral-500",
  "bg-neutral-700 dark:bg-neutral-300",
  "bg-neutral-950 dark:bg-white",
];

const monthNames = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  fr: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"],
};

function toWeeks(days: ContributionDay[]): ContributionDay[][] {
  const weeks: ContributionDay[][] = [];
  let week: ContributionDay[] = [];
  for (const day of days) {
    if (new Date(day.date + "T00:00:00Z").getUTCDay() === 0 && week.length) {
      weeks.push(week);
      week = [];
    }
    week.push(day);
  }
  if (week.length) weeks.push(week);
  return weeks;
}

type Hovered = { day: ContributionDay; x: number; y: number; width: number };

export function ContributionGraph({ data }: { data: ContributionData }) {
  const { locale } = useLocale();
  const t = ui[locale];
  const weeks = toWeeks(data.days);
  const scroller = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<Hovered | null>(null);

  // on narrow screens the grid scrolls; start at today, not a year ago
  useEffect(() => {
    const el = scroller.current;
    const inner = grid.current;
    if (!el || !inner) return;
    // fonts and hydration can widen the grid after mount, so keep pinning
    // to the end until the visitor scrolls it themselves
    let touched = false;
    const pin = () => {
      if (!touched) el.scrollLeft = el.scrollWidth;
    };
    const stop = () => (touched = true);
    pin();
    const observer = new ResizeObserver(pin);
    observer.observe(inner);
    el.addEventListener("pointerdown", stop);
    el.addEventListener("wheel", stop, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("pointerdown", stop);
      el.removeEventListener("wheel", stop);
    };
  }, []);

  function show(day: ContributionDay, cell: HTMLElement) {
    const box = grid.current?.getBoundingClientRect();
    const c = cell.getBoundingClientRect();
    if (!box) return;
    setHovered({ day, x: c.left - box.left + c.width / 2, y: c.top - box.top, width: box.width });
  }

  const dateFormat = new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  const monthLabels: { index: number; label: string }[] = [];
  let lastMonth = -1;
  weeks.forEach((week, i) => {
    const month = new Date(week[0].date + "T00:00:00Z").getUTCMonth();
    if (month !== lastMonth) {
      // skip a label crowded against the previous one
      const prev = monthLabels[monthLabels.length - 1];
      if (!prev || i - prev.index >= 3) {
        monthLabels.push({ index: i, label: monthNames[locale][month] });
      }
      lastMonth = month;
    }
  });

  return (
    <div className="mt-8">
      <div ref={scroller} className="overflow-x-auto pt-8 -mt-8">
        <div ref={grid} className="relative min-w-[640px]" onPointerLeave={() => setHovered(null)}>
        <div className="relative mb-1 h-4 font-mono text-[10px] text-muted-foreground">
          {monthLabels.map((m) => (
            <span
              key={`${m.label}-${m.index}`}
              className="absolute"
              style={{ left: `${(m.index / weeks.length) * 100}%` }}
            >
              {m.label}
            </span>
          ))}
        </div>
        <div className="flex gap-[3px]" aria-hidden>
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-1 flex-col gap-[3px]">
              {Array.from({ length: 7 }, (_, di) => {
                const day = week.find(
                  (d) => new Date(d.date + "T00:00:00Z").getUTCDay() === di,
                );
                return (
                  <div
                    key={di}
                    onPointerEnter={day ? (e) => show(day, e.currentTarget) : undefined}
                    onClick={day ? (e) => show(day, e.currentTarget) : undefined}
                    className={`aspect-square w-full rounded-[2px] transition-shadow ${
                      day ? levelClasses[day.level] : "bg-transparent"
                    } ${
                      hovered && day && hovered.day.date === day.date
                        ? "ring-1 ring-foreground ring-offset-1 ring-offset-background"
                        : ""
                    }`}
                  />
                );
              })}
            </div>
          ))}
        </div>
        {hovered && (
          <div
            role="status"
            className={`pointer-events-none absolute z-10 -translate-y-full whitespace-nowrap rounded-md border border-border bg-popover px-2 py-1 font-mono text-[10px] text-popover-foreground shadow-md ${
              hovered.x < 110 ? "-translate-x-1" : hovered.x > hovered.width - 110 ? "-translate-x-[calc(100%-4px)]" : "-translate-x-1/2"
            }`}
            style={{ left: hovered.x, top: hovered.y - 6 }}
          >
            {t.hero.contribDay
              .replace("{count}", String(hovered.day.count))
              .replace("{date}", dateFormat.format(new Date(hovered.day.date + "T00:00:00Z")))}
          </div>
        )}
        </div>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-muted-foreground">
        <p>{t.hero.contribTotal.replace("{count}", String(data.total))}</p>
        <div className="flex items-center gap-1">
          <span>{t.hero.less}</span>
          {levelClasses.map((c) => (
            <span key={c} className={`size-2.5 rounded-[2px] ${c}`} />
          ))}
          <span>{t.hero.more}</span>
        </div>
      </div>
    </div>
  );
}
