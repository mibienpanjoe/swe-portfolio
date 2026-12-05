"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/components/providers";
import { ui } from "@/lib/content";

const sections = ["experience", "education", "projects", "certifications", "toolkit"] as const;
type Section = (typeof sections)[number];

// the section whose heading most recently crossed the top third of the viewport
function useActiveSection() {
  const [active, setActive] = useState<Section | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      let current: Section | null = null;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // at the very bottom the last short section never reaches the line
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = sections[sections.length - 1];
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return active;
}

export function Nav() {
  const { locale, setLocale } = useLocale();
  const { setTheme } = useTheme();
  const t = ui[locale];
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (id: Section) =>
    `relative py-1 transition-colors hover:text-foreground ${
      active === id
        ? "text-foreground after:absolute after:inset-x-0 after:-bottom-[13px] after:h-px after:bg-foreground"
        : ""
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-dashed border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-3xl items-center gap-5 px-4 py-3">
        <a href="#top" className="shrink-0" onClick={() => setOpen(false)}>
          <Image
            src="/images/l-mark.png"
            alt="PARE Mibienpan Joseph"
            width={28}
            height={28}
            className="dark:invert"
          />
        </a>
        <div className="hidden items-center gap-4 text-sm text-muted-foreground sm:flex">
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={linkClass(id)}
              aria-current={active === id ? "location" : undefined}
            >
              {t.nav[id]}
            </a>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="font-mono text-xs"
            onClick={() => setLocale(locale === "en" ? "fr" : "en")}
            aria-label={locale === "en" ? "Passer en français" : "Switch to English"}
          >
            {locale === "en" ? "FR" : "EN"}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() =>
              setTheme(
                document.documentElement.classList.contains("dark")
                  ? "light"
                  : "dark",
              )
            }
            aria-label="Toggle theme"
          >
            {/* the active theme is a class on <html>, so CSS picks the icon
                and the server render never guesses wrong */}
            <Sun className="hidden size-4 dark:block" />
            <Moon className="size-4 dark:hidden" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="sm:hidden"
            aria-label={t.nav.menu}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </Button>
        </div>
      </nav>
      {open && (
        <div
          id="mobile-nav"
          className="border-t border-dashed border-border/60 sm:hidden"
        >
          <ul className="mx-auto max-w-3xl px-4 py-2">
            {sections.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === id ? "location" : undefined}
                  className={`flex min-h-11 items-center justify-between font-mono text-sm transition-colors hover:text-foreground ${
                    active === id ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <span>~/{id}</span>
                  <span className="font-sans">{t.nav[id]}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
