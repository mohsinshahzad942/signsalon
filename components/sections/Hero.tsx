"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Clock, MapPin } from "lucide-react";
import { BookButton } from "@/components/ui/BookButton";
import { Stars } from "@/components/ui/Icons";
import { business, photos } from "@/data/business";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [use3D, setUse3D] = useState(false);
  const [inView, setInView] = useState(true);

  // Decide on WebGL after first paint: capable device, no reduced motion, no data saver.
  useEffect(() => {
    if (reduce) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    if (nav.connection?.saveData) return;
    if ((nav.deviceMemory ?? 8) < 3) return;
    if (!supportsWebGL()) return;
    const id = (window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 300)))(() => setUse3D(true));
    return () => (window.cancelIdleCallback ?? clearTimeout)(id as number);
  }, [reduce]);

  // Pause the WebGL loop when the hero is off-screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.02 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pointer-driven tilt for the photo stack (CSS 3D, works without WebGL).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const rotY = useTransform(sx, [-1, 1], [-9, 9]);
  const rotX = useTransform(sy, [-1, 1], [7, -7]);
  const shiftA = useTransform(sx, [-1, 1], [-14, 14]);
  const shiftB = useTransform(sx, [-1, 1], [10, -10]);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return;
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  // Gentle exit as the visitor scrolls on.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);

  const lines = ["Your Beauty.", "Your Confidence.", "Your Signature."];

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="grain relative isolate overflow-hidden pt-28 pb-16 md:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-10"
      aria-labelledby="hero-title"
    >
      {/* light: warm champagne bloom + ivory falloff */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-[-10%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle_at_center,rgba(214,182,128,.38),rgba(250,246,239,0)_62%)]" />
        <div className="absolute bottom-[-30%] left-[-20%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle_at_center,rgba(176,54,92,.10),rgba(250,246,239,0)_60%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ivory" />
      </div>

      <div className="mx-auto grid w-full max-w-[1320px] items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.08fr_1fr] lg:gap-8">
        {/* Copy */}
        <motion.div style={{ y: copyY, opacity: copyOpacity }} className="relative z-10">
          <motion.a
            href="#reviews"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="inline-flex items-center gap-3 rounded-full border border-midnight/10 bg-porcelain/70 py-2 pr-4 pl-3 text-[0.78rem] text-midnight/80 backdrop-blur-md transition hover:border-champagne"
          >
            <Stars value={business.google.rating} className="h-3.5 w-3.5" />
            <span>
              <strong className="font-semibold text-midnight">{business.google.rating.toFixed(1)}</strong> from{" "}
              {business.google.reviewCount} Google reviews
            </span>
          </motion.a>

          <h1 id="hero-title" className="display mt-7 text-[clamp(2.9rem,5.7vw,5.9rem)] text-midnight">
            <span className="sr-only">Sign Ladies Salon, Khalifa City A, Abu Dhabi: </span>
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${i === 2 ? "text-rose italic" : ""}`}
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.12 + i * 0.12, ease }}
                >
                  {i === 2 ? (
                    <>
                      Your <span className="font-normal">Signature.</span>
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="mt-7 max-w-[34rem] text-[1.06rem] leading-relaxed text-muted md:text-lg"
          >
            Discover a beautiful salon experience at Sign Ladies Salon, Khalifa City A, Abu Dhabi.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.68, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <BookButton location="hero" />
            <a href="#services" className="btn btn-ghost">
              Explore Our Services <ArrowDown className="h-4 w-4" strokeWidth={1.8} />
            </a>
          </motion.div>

          <motion.ul
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-[0.82rem] text-midnight/70"
          >
            <li className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-champagne-deep" strokeWidth={1.7} /> Open daily, 10 AM to 10 PM
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-champagne-deep" strokeWidth={1.7} /> {business.address.area}
            </li>
          </motion.ul>
        </motion.div>

        {/* 3D stage */}
        <motion.div
          ref={stageRef}
          style={{ y: stageY }}
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.2, ease }}
          className="relative mx-auto aspect-square w-full max-w-[620px] [perspective:1400px]"
        >
          {/* WebGL ring + pearls, or a CSS ring fallback */}
          <div className="absolute inset-[-6%]">
            {use3D ? (
              <HeroScene active={inView} eventSource={sectionRef} />
            ) : (
              <div aria-hidden className="absolute inset-[12%] rounded-full border-[10px] border-champagne/70 shadow-[0_30px_80px_-30px_rgba(156,122,65,.6),inset_0_0_30px_rgba(255,255,255,.6)] [border-image:none]">
                <div className="absolute inset-3 rounded-full border border-rose/40" />
              </div>
            )}
          </div>

          <motion.div style={{ rotateX: rotX, rotateY: rotY }} className="absolute inset-0 [transform-style:preserve-3d]">
            {/* back-left: the pedicure lounge */}
            <motion.figure
              style={{ x: shiftB }}
              className="absolute top-[6%] left-[4%] w-[33%] overflow-hidden rounded-[22px] shadow-[0_40px_70px_-30px_rgba(20,28,58,.55)] [transform:translateZ(-60px)_rotate(-5deg)]"
            >
              <Image src={photos.lounge.src} alt={photos.lounge.alt} width={photos.lounge.width} height={photos.lounge.height} priority sizes="(min-width:1024px) 210px, 33vw" className="h-auto w-full" />
            </motion.figure>

            {/* back-right: nails */}
            <motion.figure
              style={{ x: shiftA }}
              className="absolute top-[2%] right-[3%] w-[36%] overflow-hidden rounded-[22px] shadow-[0_40px_70px_-30px_rgba(20,28,58,.55)] [transform:translateZ(-20px)_rotate(6deg)]"
            >
              <Image src={photos.nailsBurgundy.src} alt={photos.nailsBurgundy.alt} width={photos.nailsBurgundy.width} height={photos.nailsBurgundy.height} priority sizes="(min-width:1024px) 230px, 36vw" className="h-auto w-full" />
            </motion.figure>

            {/* front: lashes */}
            <figure className="absolute bottom-[5%] left-1/2 w-[56%] overflow-hidden rounded-[26px] bg-porcelain p-2 shadow-[0_60px_90px_-35px_rgba(20,28,58,.65)] [transform:translateX(-50%)_translateZ(80px)]">
              <Image src={photos.lashes1.src} alt={photos.lashes1.alt} width={photos.lashes1.width} height={photos.lashes1.height} priority sizes="(min-width:1024px) 340px, 56vw" className="h-auto w-full rounded-[20px]" />
              <figcaption className="flex items-center justify-between px-2 pt-2.5 pb-1 text-[0.7rem] tracking-[0.18em] text-midnight/70 uppercase">
                <span>Lash extensions</span>
                <span className="font-script text-xl tracking-normal text-rose normal-case">Sign</span>
              </figcaption>
            </figure>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
