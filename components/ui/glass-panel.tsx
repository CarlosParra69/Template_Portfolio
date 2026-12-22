import type { HTMLAttributes } from "react";
import { cx } from "@/lib/cx";

type GlassPanelProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "section" | "nav" | "figure" | "article";
};

export function GlassPanel({ as: Tag = "div", className, ...props }: GlassPanelProps) {
  return <Tag className={cx("glass", className)} {...props} />;
}
