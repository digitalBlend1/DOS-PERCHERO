"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface PerspectiveRailItem {
  id: string;
  name: string;
  note?: string;
  price: string;
  description: string;
  details?: string[];
  image: string;
  backImage?: string;
  sideImage?: string;
}

export interface PerspectiveRailHeroProps {
  items: PerspectiveRailItem[];
  /** Controlled active item id. */
  value?: string;
  /** Initial active item id when uncontrolled. */
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  /** UI strings (Spanish by default). */
  labels?: Partial<typeof DEFAULT_LABELS>;
}

const DEFAULT_LABELS = {
  rail: "Perchero de productos",
  view: "Vista de la prenda",
  front: "Frente",
  side: "Lado",
  back: "Espalda",
  previous: "Prenda anterior",
  next: "Prenda siguiente",
};

type View = "front" | "side" | "back";

const STEP_X = 150; // horizontal distance between hangers along the rail
const STEP_Z = 120; // how far each hanger sits behind the previous one
const ITEM_W = 250;
const ITEM_H = 340;
const HOOK_H = 34;
const PERSPECTIVE = 1500;
const RAIL_ANGLE = Math.round(((Math.atan2(STEP_Z, STEP_X) * 180) / Math.PI) * 1000) / 1000;
// Round so server and client serialise identical inline transforms (avoids hydration noise).
const r = (n: number) => Math.round(n * 1000) / 1000;
const SERIF = 'var(--hgr-serif, "Bodoni Moda", "Playfair Display", Georgia, "Times New Roman", serif)';

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
const pad = (n: number) => String(n).padStart(2, "0");

export function PerspectiveRailHero({
  items,
  value,
  defaultValue,
  onValueChange,
  title,
  description,
  className,
  labels: labelOverrides,
}: PerspectiveRailHeroProps) {
  const labels = { ...DEFAULT_LABELS, ...labelOverrides };
  const count = items.length;
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.id ?? "");
  const activeId = value ?? internal;
  const found = items.findIndex((item) => item.id === activeId);
  const activeIndex = found < 0 ? 0 : found;
  const active = items[activeIndex];

  const [viewState, setViewState] = React.useState<{ id: string; view: View }>({ id: "", view: "front" });
  const view: View = viewState.id === active?.id ? viewState.view : "front";

  const [pos, setPos] = React.useState(activeIndex);
  const [dragging, setDragging] = React.useState(false);
  const posRef = React.useRef(activeIndex);
  const targetRef = React.useRef(activeIndex);
  const draggingRef = React.useRef(false);
  const reducedRef = React.useRef(false);
  const rafRef = React.useRef(0);
  const drag = React.useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startTarget: 0,
    moved: false,
    suppressClick: false,
    lastX: 0,
    lastT: 0,
    velocity: 0,
  });

  const tick = React.useCallback(() => {
    const diff = targetRef.current - posRef.current;
    if (Math.abs(diff) < 0.0008) {
      posRef.current = targetRef.current;
      setPos(posRef.current);
      rafRef.current = 0;
      return;
    }
    posRef.current += diff * (draggingRef.current ? 0.35 : 0.11);
    setPos(posRef.current);
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const run = React.useCallback(() => {
    if (reducedRef.current) {
      posRef.current = targetRef.current;
      setPos(posRef.current);
      return;
    }
    if (!rafRef.current) rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  React.useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, []);

  React.useEffect(() => {
    if (draggingRef.current) return;
    targetRef.current = activeIndex;
    run();
  }, [activeIndex, run]);

  const select = React.useCallback(
    (index: number) => {
      const next = items[clamp(index, 0, count - 1)];
      if (!next) return;
      targetRef.current = clamp(index, 0, count - 1);
      run();
      if (next.id === activeId) return;
      if (value === undefined) setInternal(next.id);
      onValueChange?.(next.id);
    },
    [items, count, activeId, value, onValueChange, run],
  );

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startTarget: targetRef.current,
      moved: false,
      suppressClick: false,
      lastX: e.clientX,
      lastT: performance.now(),
      velocity: 0,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active || e.pointerId !== d.pointerId) return;
    const dx = e.clientX - d.startX;
    if (!d.moved) {
      if (Math.abs(dx) < 6) return;
      d.moved = true;
      draggingRef.current = true;
      setDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const now = performance.now();
    const dt = now - d.lastT;
    if (dt > 0) d.velocity = (e.clientX - d.lastX) / dt;
    d.lastX = e.clientX;
    d.lastT = now;
    targetRef.current = clamp(d.startTarget - dx / (STEP_X * 0.9), -0.4, count - 0.6);
    run();
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active || e.pointerId !== d.pointerId) return;
    d.active = false;
    if (!d.moved) return;
    d.suppressClick = true;
    window.setTimeout(() => {
      drag.current.suppressClick = false;
    }, 0);
    draggingRef.current = false;
    setDragging(false);
    select(Math.round(targetRef.current - clamp(d.velocity * 0.8, -1, 1)));
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") select(activeIndex + 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") select(activeIndex - 1);
    else if (e.key === "Home") select(0);
    else if (e.key === "End") select(count - 1);
    else return;
    e.preventDefault();
  };

  if (!active) return null;

  const sway = clamp((posRef.current - targetRef.current) * 7, -9, 9);
  const views: View[] = ["front", ...(active.sideImage ? (["side"] as const) : []), ...(active.backImage ? (["back"] as const) : [])];

  return (
    <section
      className={cn(
        "relative isolate flex min-h-svh w-full flex-col overflow-hidden bg-[#efe8dc] text-[#201d19]",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 45% 38%, rgba(255,255,255,.55), transparent 70%), linear-gradient(to bottom, transparent 70%, rgba(32,29,25,.07))",
        }}
      />

      <header className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-12 md:pt-16">
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#201d19]/55">
          {pad(activeIndex + 1)} / {pad(count)}
        </p>
        {title ? (
          <h1
            className="max-w-xl text-4xl leading-[1.05] tracking-tight md:text-6xl"
            style={{ fontFamily: SERIF, fontWeight: 500 }}
          >
            {title}
          </h1>
        ) : null}
        {description ? <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#201d19]/65">{description}</p> : null}
      </header>

      <div
        role="group"
        aria-roledescription="carousel"
        aria-label={labels.rail}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={cn(
          "relative mx-auto mt-2 h-[480px] w-full max-w-6xl select-none outline-none md:mt-0 md:h-[560px]",
          "touch-pan-y focus-visible:ring-2 focus-visible:ring-[#201d19]/30",
          dragging ? "cursor-grabbing" : "cursor-grab",
        )}
        style={{ perspective: PERSPECTIVE, perspectiveOrigin: "50% 28%" }}
      >
        <div
          className="absolute top-6 left-[46%] h-0 w-0 origin-top scale-[0.72] sm:scale-90 md:scale-100"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* the rail itself */}
          <div
            aria-hidden
            className="absolute rounded-full"
            style={{
              left: -900,
              width: 3400,
              top: HOOK_H - 6,
              height: 7,
              background: "linear-gradient(to bottom, #f6f2ea 0%, #a29a8d 45%, #4a453d 100%)",
              boxShadow: "0 10px 18px rgba(32,29,25,.22)",
              transform: `rotateY(${RAIL_ANGLE}deg)`,
              transformOrigin: "900px 50%",
              maskImage: "linear-gradient(to right, transparent 0%, #000 30%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 30%)",
            }}
          />

          {items.map((item, i) => {
            const d = i - pos;
            const ad = Math.abs(d);
            const isCurrent = i === activeIndex;
            const sideWeight = item.sideImage ? clamp((ad - 0.25) / 0.5, 0, 1) : 0;

            let front = 1 - sideWeight;
            let side = sideWeight;
            let back = 0;
            if (isCurrent && view === "side" && item.sideImage) {
              front = 0;
              side = 1;
            } else if (isCurrent && view === "back" && item.backImage) {
              front = 0;
              side = 0;
              back = 1;
            }

            const opacity = d < 0 ? clamp(1 + d * 0.85, 0, 1) : clamp(1 - d * 0.085, 0.22, 1);
            const rotateY = RAIL_ANGLE * (item.sideImage ? 0.3 : 0.55) * Math.min(ad, 1);
            const hidden = opacity <= 0.01 || ad > 6.5;

            return (
              <button
                key={item.id}
                type="button"
                aria-label={`${item.name}, ${item.price}`}
                aria-current={isCurrent ? "true" : undefined}
                tabIndex={-1}
                onClick={() => {
                  if (drag.current.suppressClick) return;
                  select(i);
                }}
                className="absolute block cursor-[inherit] border-0 bg-transparent p-0 text-left outline-none"
                style={{
                  left: -ITEM_W / 2,
                  top: 0,
                  width: ITEM_W,
                  height: ITEM_H + HOOK_H,
                  opacity,
                  visibility: hidden ? "hidden" : "visible",
                  pointerEvents: hidden ? "none" : "auto",
                  transformOrigin: "50% 0",
                  transformStyle: "preserve-3d",
                  transform: `translate3d(${r(d * STEP_X)}px, 0px, ${r(-d * STEP_Z)}px) rotateY(${r(rotateY)}deg) rotateZ(${r(isCurrent ? 0 : sway)}deg)`,
                }}
              >
                <svg
                  aria-hidden
                  viewBox="0 0 40 34"
                  className="absolute top-0 left-1/2 -ml-5 h-[34px] w-10"
                  fill="none"
                  stroke="#4a453d"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="M20 33V20c0-5 7-5 7-10a7 7 0 1 0-14 0" />
                  <path d="M20 33 4 33" opacity="0" />
                </svg>
                <div className="absolute inset-x-0" style={{ top: HOOK_H, height: ITEM_H }}>
                  {[
                    { src: item.image, o: front },
                    { src: item.sideImage, o: side },
                    { src: item.backImage, o: back },
                  ].map((layer, k) =>
                    layer.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={k}
                        src={layer.src}
                        alt={k === 0 ? item.name : ""}
                        draggable={false}
                        className="absolute inset-0 h-full w-full object-contain object-top transition-opacity duration-200"
                        style={{
                          opacity: layer.o,
                          filter: "drop-shadow(0 18px 22px rgba(32,29,25,.22))",
                        }}
                      />
                    ) : null,
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-auto grid w-full max-w-6xl gap-6 px-6 pb-10 md:grid-cols-[1fr_auto] md:items-end">
        <div
          key={active.id}
          aria-live="polite"
          className="animate-in fade-in slide-in-from-bottom-2 max-w-md duration-500"
        >
          <div className="flex items-baseline gap-3">
            <h2 className="text-2xl md:text-3xl" style={{ fontFamily: SERIF, fontWeight: 500 }}>
              {active.name}
            </h2>
            <span className="text-lg tabular-nums">{active.price}</span>
          </div>
          {active.note ? (
            <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-[#201d19]/55">{active.note}</p>
          ) : null}
          <p className="mt-3 text-sm leading-relaxed text-[#201d19]/70">{active.description}</p>
          {active.details && active.details.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2">
              {active.details.map((detail) => (
                <li key={detail} className="rounded-full border border-[#201d19]/20 px-3 py-1 text-xs text-[#201d19]/75">
                  {detail}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          {views.length > 1 ? (
            <div role="group" aria-label={labels.view} className="inline-flex rounded-full border border-[#201d19]/20 p-0.5">
              {views.map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={view === v}
                  onClick={() => setViewState({ id: active.id, view: v })}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs transition-colors",
                    view === v ? "bg-[#201d19] text-[#efe8dc]" : "text-[#201d19]/70 hover:text-[#201d19]",
                  )}
                >
                  {labels[v]}
                </button>
              ))}
            </div>
          ) : null}
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={labels.previous}
              disabled={activeIndex === 0}
              onClick={() => select(activeIndex - 1)}
              className="grid size-10 place-items-center rounded-full border border-[#201d19]/25 transition-colors hover:bg-[#201d19] hover:text-[#efe8dc] disabled:pointer-events-none disabled:opacity-30"
            >
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 3 5 8l5 5" />
              </svg>
            </button>
            <button
              type="button"
              aria-label={labels.next}
              disabled={activeIndex === count - 1}
              onClick={() => select(activeIndex + 1)}
              className="grid size-10 place-items-center rounded-full border border-[#201d19]/25 transition-colors hover:bg-[#201d19] hover:text-[#efe8dc] disabled:pointer-events-none disabled:opacity-30"
            >
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 3 5 5-5 5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PerspectiveRailHero;
