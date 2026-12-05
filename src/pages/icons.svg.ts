import type { APIRoute } from "astro";
import { experience, projects, skillGroups } from "@/lib/content";
import { iconId, icons } from "@/lib/tech-icons";

// One sprite of every brand icon the site uses, built at build time. Pages
// reference it with <use href="/icons.svg#si-go">, so the long paths stay
// out of the HTML and are cached once for both languages.
export const GET: APIRoute = () => {
  const used = new Set([
    "Go",
    "TypeScript",
    "Python",
    ...projects.flatMap((p) => p.tech),
    ...experience.flatMap((e) => e.tech ?? []),
    ...skillGroups.flatMap((g) => g.items),
  ]);
  const symbols = [...used]
    .filter((name) => icons[name])
    .map((name) => `<symbol id="${iconId(name)}" viewBox="0 0 24 24"><path d="${icons[name].path}"/></symbol>`)
    .join("");
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg">${symbols}</svg>`, {
    headers: { "Content-Type": "image/svg+xml" },
  });
};
