"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type NavigationSection = {
  title: string;
  href: string;
};

export type MenuData = {
  id: number;
  img: string;
  imgAlt: string;
  userComment: string;
  userAvatar: string;
};

type HeroSection41Props = {
  navigationData: NavigationSection[];
  menudata: MenuData[];
  /** Milisegundos entre platos. 0 desactiva el avance automático. */
  autoplayMs?: number;
  className?: string;
};

export default function HeroSection41({
  navigationData,
  menudata,
  autoplayMs = 5000,
  className,
}: HeroSection41Props) {
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const count = menudata.length;

  React.useEffect(() => {
    if (!autoplayMs || paused || count < 2) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % count), autoplayMs);
    return () => window.clearInterval(t);
  }, [autoplayMs, paused, count]);

  if (count === 0) return null;
  const active = menudata[index] ?? menudata[0];

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + count) % count);

  return (
    <section
      className={cn(
        "relative isolate min-h-screen overflow-hidden bg-[oklch(0.17_0.02_60)] text-[oklch(0.97_0.01_80)]",
        className,
      )}
    >
      {/* resplandor detrás del plato */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.45_0.12_55/0.55),transparent)]"
      />

      {/* barra de navegación */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
        <a href="#" className="text-lg font-semibold tracking-wide">
          Sabor<span className="text-[oklch(0.78_0.15_65)]">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {navigationData.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              {item.title}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-full border border-white/20 px-4 py-2 text-sm md:hidden"
          aria-expanded={menuOpen}
          aria-controls="hero41-mobile-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? "Cerrar" : "Menú"}
        </button>
      </header>

      {menuOpen && (
        <nav
          id="hero41-mobile-nav"
          className="mx-6 flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur md:hidden"
        >
          {navigationData.map((item) => (
            <a
              key={item.title}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/10"
            >
              {item.title}
            </a>
          ))}
        </nav>
      )}

      <div
        className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-16 pt-6 sm:px-10 lg:min-h-[calc(100vh-6rem)] lg:grid-cols-2 lg:gap-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* texto */}
        <div className="order-2 space-y-8 lg:order-1">
          <div className="space-y-5">
            <p className="text-xs uppercase tracking-[0.3em] text-[oklch(0.78_0.15_65)]">
              Cocina de autor
            </p>
            <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
              Cada plato, una pequeña celebración.
            </h1>
            <p className="max-w-md text-base text-white/65">
              Ingredientes de temporada, fuego lento y una mesa donde quedarse un rato más.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#"
              className="rounded-full bg-[oklch(0.78_0.15_65)] px-6 py-3 text-sm font-medium text-[oklch(0.2_0.03_60)] transition-transform hover:scale-[1.03]"
            >
              Reservar mesa
            </a>
            <a
              href="#"
              className="rounded-full border border-white/25 px-6 py-3 text-sm transition-colors hover:bg-white/10"
            >
              Ver la carta
            </a>
          </div>

          {/* reseña del plato activo */}
          <figure
            key={active.id + "-" + index}
            className="flex max-w-md animate-in fade-in slide-in-from-bottom-2 items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur duration-500"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.userAvatar}
              alt=""
              className="size-12 shrink-0 rounded-full object-cover"
            />
            <blockquote className="text-sm leading-relaxed text-white/80">
              “{active.userComment}”
            </blockquote>
          </figure>
        </div>

        {/* plato */}
        <div className="order-1 flex flex-col items-center gap-8 lg:order-2">
          <div className="relative aspect-square w-full max-w-[34rem]">
            {menudata.map((m, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={m.id + "-" + i}
                src={m.img}
                alt={m.imgAlt}
                className={cn(
                  "absolute inset-0 size-full object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.55)] transition-all duration-700 ease-out",
                  i === index
                    ? "rotate-0 scale-100 opacity-100"
                    : "pointer-events-none -rotate-12 scale-90 opacity-0",
                )}
                aria-hidden={i !== index}
              />
            ))}
          </div>

          {/* selector */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Plato anterior"
              className="grid size-10 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <div className="flex items-center gap-2">
              {menudata.map((m, i) => (
                <button
                  key={m.id + "-" + i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Ver plato ${i + 1}`}
                  aria-current={i === index}
                  className={cn(
                    "size-12 overflow-hidden rounded-full border-2 bg-white/5 p-1 transition-all",
                    i === index
                      ? "scale-110 border-[oklch(0.78_0.15_65)]"
                      : "border-transparent opacity-60 hover:opacity-100",
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.img} alt="" className="size-full object-contain" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Plato siguiente"
              className="grid size-10 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
