"use client";

import { Badge } from "@/components/ui/badge";
import { TechIcon } from "@/components/tech-icon";
import { SectionHeading } from "@/components/section-heading";
import { useLocale } from "@/components/providers";
import { experience, ui } from "@/lib/content";

export function Experience() {
  const { locale } = useLocale();
  const t = ui[locale];

  return (
    <section>
      <SectionHeading id="experience" path="experience" title={t.sections.experience} />
      <ol className="relative space-y-8 border-l border-dashed border-border pl-6">
        {experience.map((job) => (
          <li key={job.id} className="reveal relative">
            <span
              aria-hidden
              className={`absolute top-1.5 -left-[29px] size-2.5 rounded-full border-2 border-background ${
                job.current ? "bg-green-500 ring-4 ring-green-500/20" : "bg-muted-foreground/60"
              }`}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-semibold">
                {job.role[locale]}
                <span className="font-normal text-muted-foreground"> · {job.org}</span>
              </h3>
              <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                {job.current && (
                  <span className="rounded-full border border-green-500/40 px-2 py-0.5 text-green-600 dark:text-green-400">
                    {t.experience.now}
                  </span>
                )}
                {job.period[locale]}
              </p>
            </div>
            {job.team && (
              <p className="mt-0.5 text-sm text-muted-foreground">{job.team[locale]}</p>
            )}
            <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
              {job.points.map((point) => (
                <li key={point.en} className="flex gap-2">
                  <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/60" />
                  <span>{point[locale]}</span>
                </li>
              ))}
            </ul>
            {job.tech && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {job.tech.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="gap-1 border border-dashed border-border bg-secondary/50 font-mono text-[10px] font-normal"
                  >
                    <TechIcon name={tech} className="size-2.5" />
                    {tech}
                  </Badge>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
