"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { CoreFallback } from "./fallback";

const Scene = dynamic(() => import("./scene"), { ssr: false });

class Guard extends Component<{ children: React.ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

/** The AEGIS Intelligence Core. 3D loads after the page is usable; the drawing stands in until then. */
type Props = { active?: number | null; spread?: number; className?: string; accent?: number; dim?: boolean; tone?: string; fallback?: React.ReactNode };

export function IntelligenceCore({ active = null, spread = 0, className, accent, dim, tone, fallback }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<{ gl: boolean; still: boolean; lite: boolean }>({ gl: false, still: false, lite: false });
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onFail = useCallback(() => setReady(false), []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (!e.isIntersecting) return;
      const probe = document.createElement("canvas").getContext("webgl2");
      probe?.getExtension("WEBGL_lose_context")?.loseContext();
      setMode((m) => m.gl ? m : { gl: !!probe, still: matchMedia("(prefers-reduced-motion: reduce)").matches, lite: matchMedia("(max-width: 767px)").matches });
    }, { rootMargin: "100px" });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className={cn("relative aspect-square w-full", className)} role="img" aria-label="The AEGIS Intelligence Core: five metal layers around an amber centre">
      <div className={cn("absolute inset-[6%] transition-opacity duration-700", ready && "opacity-0")}>{fallback ?? <CoreFallback active={active} spread={spread} />}</div>
      {mode.gl && <div className="absolute inset-0"><Guard onFail={onFail}><Scene active={active} spread={spread} still={mode.still} lite={mode.lite && accent !== undefined} accent={accent} dim={dim} tone={tone} running={visible} onReady={onReady} /></Guard></div>}
    </div>
  );
}
