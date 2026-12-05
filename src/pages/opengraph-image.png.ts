import type { APIRoute } from "astro";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import { ui } from "@/lib/content";
import { getContributions } from "@/lib/github";

// Rendered once at build time into a static 1200x630 PNG.

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, props: Record<string, unknown>, ...children: unknown[]): Node => ({
  type,
  props: { ...props, children: children.length === 1 ? children[0] : children },
});

// dark-theme heatmap ramp; idle cells sit lower than on the page so the
// active days still carry at preview thumbnail size
const levelColors = ["#1C1C1C", "#525252", "#8A8A8A", "#D4D4D4", "#FFFFFF"];

const asset = (file: string) => readFile(join(process.cwd(), "assets", file));
const dataUri = (buffer: Buffer, mime: string) => `data:${mime};base64,${buffer.toString("base64")}`;

export const GET: APIRoute = async () => {
  const [serif, mono, avatar, mark, contributions] = await Promise.all([
    asset("instrument-serif-italic.ttf"),
    asset("geist-mono-regular.ttf"),
    asset("og-avatar.jpg"),
    asset("og-l-mark.png"),
    getContributions(),
  ]);

  // last 26 weeks, oldest first — enough history to read as a rhythm
  const days = contributions?.days.slice(-182) ?? [];
  const weeks: number[][] = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7).map((d) => d.level));

  const t = ui.en.hero;
  const muted = "#A1A1A1";

  const tree = h(
    "div",
    {
      style: {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        background: "#0A0A0A",
        color: "#FAFAFA",
        fontFamily: "Geist Mono",
      },
    },
    h("div", {
      style: {
        position: "absolute",
        top: 24,
        left: 24,
        right: 24,
        bottom: 24,
        border: "1px dashed rgba(255,255,255,0.14)",
        borderRadius: 20,
      },
    }),
    h(
      "div",
      { style: { display: "flex", alignItems: "center", gap: 14 } },
      h("img", { src: dataUri(mark, "image/png"), width: 30, height: 30 }),
      h("span", { style: { fontSize: 20, color: muted, letterSpacing: 1 } }, "mibienpan.me"),
    ),
    h(
      "div",
      { style: { display: "flex", alignItems: "center", gap: 56 } },
      h(
        "div",
        { style: { display: "flex", flexDirection: "column", flex: 1 } },
        h(
          "div",
          {
            style: {
              fontFamily: "Instrument Serif",
              fontStyle: "italic",
              fontSize: 80,
              lineHeight: 1.05,
              letterSpacing: -1,
            },
          },
          "PARE Mibienpan Joseph",
        ),
        h("div", { style: { marginTop: 18, fontSize: 22, color: muted } }, t.role),
      ),
      h("img", {
        src: dataUri(avatar, "image/jpeg"),
        width: 200,
        height: 200,
        style: { borderRadius: 28, border: "1px solid rgba(255,255,255,0.14)" },
      }),
    ),
    h(
      "div",
      { style: { display: "flex", alignItems: "flex-end", justifyContent: "space-between" } },
      h(
        "div",
        { style: { display: "flex", flexDirection: "column", gap: 14 } },
        h(
          "div",
          { style: { display: "flex", gap: 4 } },
          ...weeks.map((week) =>
            h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: 4 } },
              ...week.map((level) =>
                h("div", {
                  style: { width: 15, height: 15, borderRadius: 3, background: levelColors[level] },
                }),
              ),
            ),
          ),
        ),
        h(
          "div",
          { style: { fontSize: 17, color: muted } },
          contributions ? t.contribTotal.replace("{count}", String(contributions.total)) : "",
        ),
      ),
      h(
        "div",
        { style: { display: "flex", alignItems: "center", gap: 10 } },
        h("div", { style: { width: 10, height: 10, borderRadius: 999, background: "#22C55E" } }),
        h("span", { style: { fontSize: 19, color: muted } }, `${t.available} · ${t.location}`),
      ),
    ),
  );

  // satori's types expect React nodes; the plain object tree is what it reads
  const svg = await satori(tree as unknown as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Instrument Serif", data: serif, style: "italic", weight: 400 },
      { name: "Geist Mono", data: mono, style: "normal", weight: 400 },
    ],
  });
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
