"use client";

import { useState } from "react";
import ProjectHook from "@/components/ProjectHook";
import { process } from "@/data/process";

type Stage = (typeof process)[number];

function StageDetail({ stage }: { stage: Stage }) {
  return (
    <>
      <h3 className="text-3xl max-lg:hidden">{stage.title}</h3>
      <ProjectHook hook={stage.summary} className="lg:mt-4 max-w-md text-ink-soft" />
      <ul className="mt-6 grid w-fit gap-x-8 gap-y-1.5 font-sans text-[0.9375rem] text-ink-soft sm:grid-cols-2">
        {stage.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

/*
 * Numbered stage list on the left; hovering a stage shows it in the panel on
 * the right. Below lg there's no room for two columns, so the panel opens
 * inline under the stage on tap instead — not on hover, which would shift the
 * list under the cursor. Click also covers touch and keyboard at any width.
 */
export default function ProcessExplorer() {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
      <ol className="space-y-1">
        {process.map((stage, i) => {
          const selected = i === active;
          return (
            <li key={stage.number}>
              <button
                type="button"
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse" && matchMedia("(width >= 64rem)").matches) setActive(i);
                }}
                onClick={() => setActive(i)}
                aria-expanded={selected}
                className={`tap flex w-full items-baseline gap-4 border-l-2 px-5 py-4 text-left transition-colors ${
                  selected
                    ? "border-accent"
                    : "border-transparent hover:border-line"
                }`}
              >
                <span
                  className={`font-sans text-2xl font-light tabular-nums transition-colors ${
                    selected ? "text-accent" : "text-ink-faint"
                  }`}
                >
                  {stage.number}
                </span>
                <span
                  className={`font-sans text-base font-medium transition-colors ${
                    selected ? "text-ink" : "text-ink-soft"
                  }`}
                >
                  {stage.title}
                </span>
              </button>
              {selected && (
                <div className="px-5 pb-8 pt-4 lg:hidden">
                  <StageDetail stage={stage} />
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {/* Every panel sits in the same grid cell so the box keeps the height
          of the tallest stage and doesn't jump when switching. */}
      <div className="hidden lg:grid">
        {process.map((stage, i) => (
          <div
            key={stage.number}
            aria-hidden={i !== active}
            className={`col-start-1 row-start-1 py-4 transition-opacity duration-200 ${
              i === active ? "opacity-100" : "pointer-events-none invisible opacity-0"
            }`}
          >
            <StageDetail stage={stage} />
          </div>
        ))}
      </div>
    </div>
  );
}
