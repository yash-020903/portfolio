"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { SkillGroup } from "@/content/skills";

/**
 * Interactive skill groups (WAI-ARIA tabs pattern, automatic activation).
 * All panels stay in the DOM (inactive ones are `hidden`) so content is crawlable.
 */
export function SkillsExplorer({ groups }: { groups: SkillGroup[] }) {
  const [active, setActive] = useState(groups[0].id);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % groups.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + groups.length) % groups.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = groups.length - 1;
    else return;
    e.preventDefault();
    setActive(groups[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-12">
      <div
        role="tablist"
        aria-label="Skill groups"
        aria-orientation="vertical"
        className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
      >
        {groups.map((g, i) => {
          const selected = g.id === active;
          return (
            <button
              key={g.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`tab-${g.id}`}
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${g.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(g.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`group flex min-h-12 shrink-0 items-center justify-between gap-6 rounded-[var(--r-md)] border px-5 py-3 text-left transition-all duration-300 lg:w-full ${
                selected
                  ? "border-accent bg-accent-soft text-fg"
                  : "border-border bg-surface text-muted hover:border-border-strong hover:text-fg"
              }`}
            >
              <span className="text-lg font-semibold tracking-tight">{g.label}</span>
              <span className="eyebrow !text-inherit">{String(g.items.length).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-8">
        {groups.map((g) => (
          <div
            key={g.id}
            role="tabpanel"
            id={`panel-${g.id}`}
            aria-labelledby={`tab-${g.id}`}
            hidden={g.id !== active}
            tabIndex={0}
            className="card min-h-64 p-7 md:p-10"
          >
            <p className="eyebrow">{g.level === "established" ? "Professional skills" : "Interests & learning"}</p>
            <h3 className="h3 mt-3">{g.label}</h3>
            <p className="prose-muted mt-2 max-w-md">{g.blurb}</p>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {g.items.map((item) => (
                <li
                  key={item}
                  className={`chip !px-4 !py-2 text-base ${g.level === "exploring" ? "chip-dashed !text-sm" : ""}`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
