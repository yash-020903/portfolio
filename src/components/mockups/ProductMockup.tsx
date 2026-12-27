import type { ReactNode } from "react";
import type { MockupVariant } from "@/content/projects";

/**
 * Representative product illustrations built from tokens.
 * They are NOT screenshots and contain no figures, names or metrics —
 * just abstract UI shapes that suggest the kind of product.
 */

const bar = "rounded-full bg-border-strong/50";
const line = (w: string) => <div className={`h-1.5 ${bar}`} style={{ width: w }} />;
const accentBlock = "rounded-md bg-accent";

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative aspect-[16/11] w-full overflow-hidden rounded-[var(--r-lg)] border border-border bg-surface-2 p-3 sm:p-4"
    >
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_0%,var(--accent-soft),transparent)]" aria-hidden="true" />
      <div className="relative flex h-full flex-col overflow-hidden rounded-[var(--r-md)] border border-border bg-surface shadow-card" aria-hidden="true">
        <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
          <span className="size-2 rounded-full bg-border-strong/60" />
          <span className="size-2 rounded-full bg-border-strong/60" />
          <span className="size-2 rounded-full bg-border-strong/60" />
          <div className={`ml-3 h-2 w-1/3 ${bar} opacity-60`} />
        </div>
        <div className="min-h-0 flex-1 p-3 sm:p-4">{children}</div>
      </div>
    </div>
  );
}

function Bidding() {
  return (
    <div className="grid h-full grid-cols-3 gap-2.5">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex flex-col gap-2 rounded-md border border-border p-2">
          <div className="grid flex-1 place-items-center rounded bg-surface-2">
            <svg viewBox="0 0 64 28" className="w-3/4 text-border-strong" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 20h56M8 20l4-9c1-2 3-3 5-3h24c2 0 4 1 5 3l5 9M16 20a4 4 0 1 0 8 0M44 20a4 4 0 1 0 8 0" />
            </svg>
          </div>
          {line("70%")}
          <div className="flex items-center justify-between gap-2">
            {line("34%")}
            <div className={`h-4 w-9 ${i === 1 ? accentBlock : "rounded-md border border-border-strong"}`} />
          </div>
        </div>
      ))}
    </div>
  );
}

function Booking() {
  return (
    <div className="grid h-full grid-cols-5 gap-3">
      <div className="col-span-3 grid grid-cols-7 content-start gap-1.5">
        {Array.from({ length: 28 }).map((_, i) => (
          <div key={i} className={`aspect-square rounded ${i === 10 ? accentBlock : i % 5 === 0 ? "bg-accent-soft" : "bg-surface-2"}`} />
        ))}
      </div>
      <div className="col-span-2 flex flex-col gap-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`flex items-center gap-2 rounded-md border px-2 py-1.5 ${i === 1 ? "border-accent bg-accent-soft" : "border-border"}`}>
            <div className={`size-3 rounded-full ${i === 1 ? "bg-accent" : "bg-border-strong/50"}`} />
            {line("55%")}
          </div>
        ))}
        <div className={`mt-auto h-6 ${accentBlock}`} />
      </div>
    </div>
  );
}

function Learning() {
  return (
    <div className="grid h-full grid-cols-5 gap-3">
      <div className="col-span-3 flex flex-col gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-3 rounded-md border border-border p-2">
            <div className="size-8 shrink-0 rounded bg-accent-soft" />
            <div className="flex-1 space-y-1.5">
              {line("60%")}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                <div className="h-full rounded-full bg-accent" style={{ width: `${[80, 45, 20][i]}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="col-span-2 grid place-items-center rounded-md border border-dashed border-border-strong p-2">
        <svg viewBox="0 0 48 48" className="size-14 text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="24" cy="20" r="10" />
          <path d="m18 29-3 14 9-5 9 5-3-14M20 20l3 3 6-6" />
        </svg>
      </div>
    </div>
  );
}

function Reporting() {
  const h = [38, 62, 48, 80, 58, 92, 70];
  return (
    <div className="grid h-full grid-cols-5 gap-3">
      <div className="col-span-3 flex items-end gap-1.5 rounded-md border border-border p-3">
        {h.map((v, i) => (
          <div key={i} className={`flex-1 rounded-t ${i === 5 ? "bg-accent" : "bg-accent-soft"}`} style={{ height: `${v}%` }} />
        ))}
      </div>
      <div className="col-span-2 flex flex-col gap-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-2 border-b border-border pb-1.5">
            <div className="size-4 rounded bg-surface-2" />
            {line(`${70 - i * 8}%`)}
          </div>
        ))}
      </div>
    </div>
  );
}

function Events() {
  return (
    <div className="grid h-full grid-cols-5 gap-3">
      <div className="col-span-2 flex flex-col gap-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex gap-2">
            <div className={`mt-1 size-2 shrink-0 rounded-full ${i === 0 ? "bg-accent" : "bg-border-strong/60"}`} />
            <div className="flex-1 space-y-1.5">
              {line("45%")}
              {line("80%")}
            </div>
          </div>
        ))}
      </div>
      <div className="col-span-3 grid grid-cols-4 grid-rows-3 gap-1.5 rounded-md border border-border p-2">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className={`rounded ${[1, 6, 10].includes(i) ? "bg-accent" : "bg-surface-2"}`} />
        ))}
      </div>
    </div>
  );
}

function PosAdmin() {
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex gap-2">
        <div className={`h-5 w-16 ${accentBlock}`} />
        <div className="h-5 w-16 rounded-md border border-border" />
        <div className="h-5 w-16 rounded-md border border-border" />
      </div>
      <div className="flex-1 space-y-1.5 overflow-hidden rounded-md border border-border p-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-3 border-b border-border pb-1.5 last:border-0">
            <div className="size-3 rounded-sm border border-border-strong" />
            {line("30%")}
            {line("20%")}
            <div className={`ml-auto h-3 w-8 rounded-full ${i % 2 ? "bg-accent-soft" : "bg-surface-2"}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

function PosCashier() {
  return (
    <div className="grid h-full grid-cols-5 gap-3">
      <div className="col-span-3 grid grid-cols-3 gap-1.5">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className={`grid place-items-center rounded-md border ${i === 4 ? "border-accent bg-accent-soft" : "border-border"}`}>
            <div className="size-5 rounded-full bg-border-strong/40" />
          </div>
        ))}
      </div>
      <div className="col-span-2 flex flex-col gap-2 rounded-md border border-border p-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex justify-between gap-2">
            {line("50%")}
            {line("20%")}
          </div>
        ))}
        <div className="mt-auto h-px bg-border" />
        <div className={`h-6 ${accentBlock}`} />
      </div>
    </div>
  );
}

function Performance() {
  return (
    <div className="grid h-full grid-cols-5 gap-3">
      <div className="col-span-1 space-y-3 rounded-md border border-border p-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`rounded p-1 ${i === 1 ? "bg-accent-soft" : ""}`}>
            {line("85%")}
          </div>
        ))}
      </div>
      <div className="col-span-4 flex flex-col gap-2 rounded-md border border-border p-3">
        <div className="flex items-center justify-between gap-3">
          {line("45%")}
          <div className={`h-4 w-10 ${accentBlock}`} />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-2 rounded-md border border-border p-2">
              {line("75%")}
              <div className={`h-3 w-1/2 ${i === 1 ? "bg-accent" : "bg-accent-soft"} rounded`} />
            </div>
          ))}
        </div>
        <div className="flex-1 space-y-2 rounded-md border border-border p-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-2 border-b border-border pb-2">
              <div className="size-4 rounded-full bg-accent-soft" />
              {line("45%")}
              <div className="ml-auto h-2 w-8 rounded-full bg-accent-soft" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Social() {
  return (
    <div className="grid h-full grid-cols-5 gap-3">
      <div className="col-span-2 flex flex-col items-center gap-2 rounded-md border border-border p-2">
        <div className="grid w-full flex-1 place-items-center rounded bg-surface-2">
          <div className="size-10 rounded-full bg-accent-soft" />
        </div>
        {line("60%")}
        <div className="flex gap-2">
          <div className="size-5 rounded-full border border-border-strong" />
          <div className={`size-5 rounded-full ${"bg-accent"}`} />
        </div>
      </div>
      <div className="col-span-3 flex flex-col gap-2">
        <div className="flex items-center justify-between rounded-md border border-border p-2">
          {line("35%")}
          <div className="flex items-center gap-1.5">
            <div className="size-3.5 rounded-full bg-accent" />
            <div className="h-1.5 w-6 rounded-full bg-accent-soft" />
          </div>
        </div>
        {[0, 1].map((i) => (
          <div key={i} className="flex flex-1 items-center gap-2 rounded-md border border-border p-2">
            <div className="grid aspect-video h-full place-items-center rounded bg-surface-2">
              <div className="size-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-border-strong" />
            </div>
            <div className="flex-1 space-y-1.5">
              {line("70%")}
              {line("45%")}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Chat() {
  return (
    <div className="grid h-full grid-cols-5 gap-3">
      <div className="col-span-2 flex flex-col gap-1.5 rounded-md border border-border p-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className={`flex items-center gap-2 rounded p-1.5 ${i === 1 ? "bg-accent-soft" : ""}`}>
            <div className="size-4 shrink-0 rounded-full bg-border-strong/40" />
            {line("65%")}
          </div>
        ))}
      </div>
      <div className="col-span-3 flex flex-col gap-2 rounded-md border border-border p-2">
        <div className="flex-1 space-y-2">
          <div className="h-5 w-3/5 rounded-lg bg-surface-2" />
          <div className="ml-auto h-5 w-1/2 rounded-lg bg-accent-soft" />
          <div className="h-5 w-2/3 rounded-lg bg-surface-2" />
          <div className="ml-auto h-5 w-2/5 rounded-lg bg-accent" />
        </div>
        <div className="flex items-center gap-2 rounded-md border border-border-strong px-2 py-1.5">
          {line("50%")}
          <div className={`ml-auto size-4 ${accentBlock}`} />
        </div>
      </div>
    </div>
  );
}

const variants: Record<MockupVariant, () => ReactNode> = {
  performance: Performance,
  social: Social,
  chat: Chat,
  bidding: Bidding,
  booking: Booking,
  learning: Learning,
  reporting: Reporting,
  events: Events,
  posAdmin: PosAdmin,
  posCashier: PosCashier,
};

export function ProductMockup({ variant, name }: { variant: MockupVariant; name: string }) {
  const V = variants[variant];
  return (
    <Frame label={`Representative illustration of the ${name} interface (not a screenshot)`}>
      <V />
    </Frame>
  );
}
