import { useEffect, useRef, useState, type ReactNode, type Ref, type RefObject } from "react";

/* ---------- prefers-reduced-motion ---------- */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/* ---------- in-view (une seule fois) ---------- */
export function useInView<T extends Element>(threshold = 0.18): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ---------- reveal au scroll ---------- */
interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "left" | "right" | "scale";
}

export function Reveal({ children, className = "", delay = 0, variant = "up" }: RevealProps) {
  const reduced = usePrefersReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>();
  const hidden =
    variant === "left"
      ? "opacity-0 -translate-x-8"
      : variant === "right"
        ? "opacity-0 translate-x-8"
        : variant === "scale"
          ? "opacity-0 scale-95"
          : "opacity-0 translate-y-7";
  const shown = "opacity-100 translate-x-0 translate-y-0 scale-100";
  return (
    <div
      ref={ref as Ref<HTMLDivElement>}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${reduced || inView ? shown : hidden} ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- effet scramble/décodage ---------- */
const SCRAMBLE_CHARS = "#/\\<>*+=0123456789";

export function useScramble(text: string, enabled: boolean): string {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (!enabled) {
      setOut(text);
      return;
    }
    let raf = 0;
    let frame = 0;
    const totalFrames = Math.max(20, Math.min(34, text.length));
    const tick = () => {
      frame += 1;
      const reveal = Math.floor((frame / totalFrames) * text.length * 1.2);
      if (reveal >= text.length) {
        setOut(text);
        return;
      }
      let s = "";
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (c === " ") {
          s += " ";
          continue;
        }
        s += i < reveal ? c : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
      }
      setOut(s);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, enabled]);
  return out;
}

/* ---------- compteur animé ---------- */
export function useCountUp(target: number, start: boolean, duration = 1600): number {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (reduced) {
      setValue(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const loop = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [start, target, reduced, duration]);
  return value;
}
