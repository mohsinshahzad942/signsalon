"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { lookbook } from "@/data/business";

/**
 * The hero's signature: the salon's own photographs stand in a line that
 * recedes into a soft champagne haze. Drag, swipe, use the arrows or let it
 * play: the line walks forward, the front look leaves, and a new one arrives
 * from the back.
 *
 * One number drives everything: `p`, the current look as a float. Each card's
 * depth is `d = wrap(i - p)` in [-1, N-1). Position, size, blur, opacity and
 * turn are read from a depth table and interpolated linearly. Only transforms
 * and filters change, so the photos stay sharp and the browser can composite.
 */

const LookbookScene = dynamic(() => import("./LookbookScene"), { ssr: false });

const N = lookbook.length;
// depth stops:  -1     0     1     2     3     4     5
const KX = [-0.06, 0.34, 0.6, 0.745, 0.845, 0.915, 0.965]; // centre x, fraction of stage width
const KY = [0.6, 0.55, 0.49, 0.455, 0.43, 0.415, 0.405]; // centre y, fraction of stage height
const KH = [0.98, 0.8, 0.58, 0.44, 0.335, 0.26, 0.2]; // height, fraction of stage height
const KB = [0, 0, 1.2, 3.2, 6, 9, 13]; // blur px on screen
const KO = [0, 1, 1, 0.96, 0.82, 0.5, 0]; // opacity
const KR = [10, -6, -16, -21, -24, -26, -27]; // rotateY degrees
const BASE = KH[1];
const AUTOPLAY_MS = 4800;

const wrap = (x: number, n: number) => ((x % n) + n) % n;
function sample(table: number[], d: number) {
  const t = Math.min(Math.max(d + 1, 0), table.length - 1);
  const i = Math.min(Math.floor(t), table.length - 2);
  const f = t - i;
  return table[i] + (table[i + 1] - table[i]) * f;
}

export function DepthLookbook({
  reduce,
  active,
  webgl,
  eventSource,
}: {
  reduce: boolean;
  active: boolean;
  /** Render the line in three.js; otherwise CSS 3D transforms (the fallback). */
  webgl: boolean;
  eventSource: React.RefObject<HTMLElement | null>;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const numRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const p = useRef(0);
  const target = useRef(0);
  const size = useRef({ w: 600, h: 640 });
  const raf = useRef(0);
  const last = useRef(0);
  const dirty = useRef(true);
  const prev = useRef<{ f: string; o: string }[]>([]);
  const drag = useRef<{ x: number; start: number; moved: boolean; id: number } | null>(null);
  const [current, setCurrent] = useState(0);
  const [glFailed, setGlFailed] = useState(false);
  const use3D = webgl && !glFailed;
  useEffect(() => {
    prev.current = [];
    dirty.current = true;
  }, [use3D]);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const reduceRef = useRef(reduce);
  useEffect(() => {
    reduceRef.current = reduce;
  }, [reduce]);

  const render = useCallback(() => {
    const { w, h } = size.current;
    const cardH = h * BASE;
    const cardW = cardH * 0.76;
    for (let i = 0; i < N; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;
      let d = wrap(i - p.current, N);
      if (d >= N - 1) d -= N;
      const wpx = `${cardW}px`;
      if (el.style.width !== wpx) {
        el.style.width = wpx;
        el.style.height = `${cardH}px`;
      }
      const s = sample(KH, d) / BASE;
      const x = sample(KX, d) * w - cardW / 2;
      const y = sample(KY, d) * h - cardH / 2;
      const r = sample(KR, d);
      el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotateY(${r.toFixed(2)}deg) scale(${s.toFixed(4)})`;
      el.style.zIndex = String(100 - Math.round(d * 10));
      const f = `blur(${(sample(KB, d) / Math.max(s, 0.2)).toFixed(2)}px)`;
      const o = sample(KO, d).toFixed(3);
      const pv = prev.current[i];
      if (!pv || pv.f !== f) el.style.filter = f;
      if (!pv || pv.o !== o) el.style.opacity = o;
      prev.current[i] = { f, o };
    }
    const k = wrap(p.current, N);
    if (numRef.current) numRef.current.style.transform = `translateY(${(-k * 100) / (N + 1)}%)`;
    if (labelRef.current) labelRef.current.style.transform = `translateY(${(-k * 100) / (N + 1)}%)`;
  }, []);

  // Measure the stage; lay cards out once at front size, then only transform.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      size.current = { w: width, h: height };
      dirty.current = true;
      render();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [render]);

  // The loop: p chases target with an exponential ease; repaint only while moving.
  useEffect(() => {
    const tick = (now: number) => {
      const dt = Math.min(now - (last.current || now), 50);
      last.current = now;
      const diff = target.current - p.current;
      if (Math.abs(diff) > 0.0004) {
        p.current = reduceRef.current ? target.current : p.current + diff * (1 - Math.exp(-dt * 0.0062));
        dirty.current = true;
      } else if (p.current !== target.current) {
        p.current = target.current;
        dirty.current = true;
      }
      if (dirty.current) {
        render();
        dirty.current = false;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [render]);

  const go = useCallback((delta: number) => {
    target.current = Math.round(target.current) + delta;
    setCurrent(wrap(target.current, N));
  }, []);

  const pick = useCallback(
    (i: number) => {
      let d = wrap(i - Math.round(target.current), N);
      if (d >= N - 1) d -= N;
      if (d !== 0) go(d);
    },
    [go],
  );

  // Autoplay: only when on screen, not hovered or dragged, and motion is allowed.
  useEffect(() => {
    if (reduce || !active || hovered || dragging) return;
    const id = window.setInterval(() => go(1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [reduce, active, hovered, dragging, go]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, start: target.current, moved: false, id: e.pointerId };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const g = drag.current;
    if (!g) return;
    const dx = e.clientX - g.x;
    if (!g.moved && Math.abs(dx) > 6) {
      g.moved = true;
      setDragging(true);
      stageRef.current?.setPointerCapture(g.id);
    }
    if (g.moved) target.current = g.start - dx / Math.max(150, size.current.w * 0.32);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const g = drag.current;
    drag.current = null;
    if (!g) return;
    if (g.moved) {
      target.current = Math.round(target.current);
      setCurrent(wrap(target.current, N));
      setDragging(false);
      return;
    }
    // A tap on a card further back brings it to the front.
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-look]");
    if (!card) return;
    pick(Number(card.dataset.look));
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      go(-1);
    }
  };

  const look = lookbook[current];

  return (
    <div
      className="relative h-full w-full"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Salon lookbook. Use the arrow keys to move through the photos."
        tabIndex={0}
        onKeyDown={onKey}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`absolute inset-x-0 top-0 bottom-16 touch-pan-y select-none [perspective:1600px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {use3D && <LookbookScene active={active} pRef={p} onPick={pick} onError={() => setGlFailed(true)} eventSource={eventSource} />}
        {!use3D && lookbook.map((item, i) => (
          <div
            key={item.photo.src}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            data-look={i}
            className="absolute top-0 left-0 origin-center will-change-transform [transform-style:preserve-3d]"
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-sand shadow-[0_60px_90px_-40px_rgba(20,28,58,.6),0_0_0_1px_rgba(255,255,255,.55)_inset]">
              <Image
                src={item.photo.src}
                alt={item.photo.alt}
                fill
                draggable={false}
                priority={i < 3}
                sizes="(min-width:1024px) 380px, 62vw"
                className="pointer-events-none object-cover"
                style={{ objectPosition: item.focus ?? "50% 50%" }}
              />
              {/* glass sheen */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,.28)_0%,rgba(255,255,255,0)_32%,rgba(255,255,255,0)_70%,rgba(198,164,106,.18)_100%)]" />
            </div>
            {/* floor shadow */}
            <div aria-hidden className="pointer-events-none absolute -bottom-[5%] left-[8%] h-[4%] w-[84%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(20,28,58,.32),transparent)]" />
          </div>
        ))}
      </div>

      {/* Caption: rolling number + service, and controls */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-[200] flex items-end justify-between gap-4">
        <div className="pointer-events-auto flex items-end gap-4">
          <div className="flex h-[2.6rem] items-baseline overflow-hidden font-display text-[2.6rem] leading-[2.6rem] text-midnight">
            <span ref={numRef} className="block will-change-transform">
              {[...lookbook, lookbook[0]].map((_, i) => (
                <span key={i} className="block h-[2.6rem] tabular-nums">
                  {String((i % N) + 1).padStart(2, "0")}
                </span>
              ))}
            </span>
            <span className="ml-1.5 text-base text-midnight/40">/{String(N).padStart(2, "0")}</span>
          </div>
          <div className="mb-1 h-[1.1rem] overflow-hidden text-[0.68rem] leading-[1.1rem] font-semibold tracking-[0.2em] text-midnight/70 uppercase">
            <span ref={labelRef} className="block will-change-transform">
              {[...lookbook, lookbook[0]].map((l, i) => (
                <span key={i} className="block h-[1.1rem] whitespace-nowrap">
                  {l.label}
                </span>
              ))}
            </span>
          </div>
        </div>
        <div className="pointer-events-auto flex gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="lookbook-btn">
            <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next photo" className="lookbook-btn">
            <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Photo {current + 1} of {N}: {look.label}
      </p>
    </div>
  );
}
