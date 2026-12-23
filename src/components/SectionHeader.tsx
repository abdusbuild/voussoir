import type { ReactNode } from "react";

export default function SectionHeader({
  title,
  align = "left",
  action,
  className = "",
  as: Heading = "h2",
}: {
  title: string;
  // The page's main heading passes "h1"; it keeps the h2 size.
  as?: "h1" | "h2";
  align?: "left" | "right";
  // Optional link or control set on the same line, pushed to the right.
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div
        className={`flex items-end gap-6 ${
          align === "right" ? "text-right" : ""
        } ${action ? "justify-between" : ""}`}
      >
        <Heading className={`whitespace-nowrap ${Heading === "h1" ? "h2-style" : ""}`}>
          {title}
        </Heading>
        {action && <div className="shrink-0 pb-1.5">{action}</div>}
      </div>
    </div>
  );
}
