// Short class names backed by @layer components in global.css.
const variants = { default: "btn-primary", outline: "btn-outline", ghost: "btn-ghost" };
const sizes = { default: "", sm: "btn-sm", icon: "btn-icon" };

export function button(
  variant: keyof typeof variants = "default",
  size: keyof typeof sizes = "default",
  extra = "",
) {
  return `btn ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}

export const chip = "chip";
export const outlineChip = "chip-outline";
