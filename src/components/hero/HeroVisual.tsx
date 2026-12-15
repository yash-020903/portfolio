"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";

// Heavy 3D code is split into its own chunk and never part of the initial render.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

type NavigatorExtras = Navigator & {
  connection?: { saveData?: boolean };
  deviceMemory?: number;
};

function canRunWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    return !!gl;
  } catch {
    return false;
  }
}

/**
 * Static CSS orb renders instantly (server HTML). The WebGL scene is mounted only after
 * the page is idle, only if the device is capable, and cross-fades in when ready.
 */
export function HeroVisual() {
  const [mount, setMount] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const nav = navigator as NavigatorExtras;
    const lowPower = nav.connection?.saveData === true || (nav.deviceMemory !== undefined && nav.deviceMemory <= 2);
    if (lowPower || !canRunWebGL()) return;

    const go = () => setMount(true);
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(go, { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(go, 400);
    return () => window.clearTimeout(id);
  }, []);

  const onReady = useCallback(() => setReady(true), []);
  const onFail = useCallback(() => {
    setFailed(true);
    setReady(false);
  }, []);

  return (
    <div
      role="img"
      aria-label="Abstract chrome sculpture: an interlaced knot encircled by a thin orbital ring"
      className="relative size-full"
    >
      <div
        className={`absolute inset-0 grid place-items-center transition-opacity duration-700 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="orb" />
      </div>
      {mount && !failed ? (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <HeroScene onReady={onReady} onFail={onFail} />
        </div>
      ) : null}
    </div>
  );
}
