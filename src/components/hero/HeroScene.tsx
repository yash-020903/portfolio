"use client";

import { useEffect, useRef } from "react";

/**
 * The 3D centrepiece: a polished chrome torus knot lit by a procedural studio environment.
 *
 * Why raw Three.js (not React Three Fiber): one object, one light rig — R3F would add
 * a dependency layer for no benefit. Three itself is code-split and only loaded
 * after first paint (see HeroVisual).
 *
 * Performance rules implemented here:
 *  - procedural environment (RoomEnvironment) → zero texture downloads
 *  - device-pixel-ratio capped, lower geometry detail on small screens
 *  - rendering pauses when the hero is off-screen or the tab is hidden
 *  - reduced motion → a single static frame, no loop
 *  - WebGL context loss → reports failure so the static fallback stays visible
 */
export default function HeroScene({ onReady, onFail }: { onReady: () => void; onFail: () => void }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let teardown: () => void = () => {};

    (async () => {
      try {
        const THREE = await import("three");
        const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
        if (disposed) return;

        const small = window.matchMedia("(max-width: 767px)").matches;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const renderer = new THREE.WebGLRenderer({
          antialias: !small,
          alpha: true,
          powerPreference: small ? "low-power" : "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.25 : 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
        host.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const pmrem = new THREE.PMREMGenerator(renderer);
        const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environment = envTex;

        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
        camera.position.set(0, 0, 7.2);

        const group = new THREE.Group();
        scene.add(group);

        const knotGeo = new THREE.TorusKnotGeometry(1.15, 0.38, small ? 140 : 280, small ? 20 : 42, 2, 3);
        const material = new THREE.MeshPhysicalMaterial({
          color: 0xdfe2ff,
          metalness: 1,
          roughness: 0.14,
          clearcoat: 1,
          clearcoatRoughness: 0.08,
          envMapIntensity: 1.1,
        });
        const knot = new THREE.Mesh(knotGeo, material);
        group.add(knot);

        // A thin orbital ring adds depth and a second axis of motion.
        const ringGeo = new THREE.TorusGeometry(2.15, 0.012, 8, small ? 96 : 200);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0x6a64f2, transparent: true, opacity: 0.7 });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2.4;
        ring.rotation.y = 0.4;
        group.add(ring);

        const key = new THREE.DirectionalLight(0xffffff, 1.2);
        key.position.set(3, 4, 5);
        scene.add(key);
        const rim = new THREE.PointLight(0x7a82ff, 18, 14);
        rim.position.set(-3.5, -1.5, 2.5);
        scene.add(rim);

        // Theme-aware material/lighting — re-tuned whenever <html data-theme> changes.
        const applyTheme = () => {
          const dark = document.documentElement.dataset.theme === "dark";
          material.color.set(dark ? 0xb9c0ff : 0xdfe2ff);
          material.envMapIntensity = dark ? 0.85 : 1.15;
          material.roughness = dark ? 0.18 : 0.13;
          ringMat.color.set(dark ? 0xa8b0ff : 0x3a35e8);
          rim.color.set(dark ? 0x8e98ff : 0x9a92ff);
          rim.intensity = dark ? 26 : 14;
          renderer.toneMappingExposure = dark ? 0.95 : 1.08;
          renderOnce();
        };

        // On wide screens the copy sits on the left, so nudge the sculpture right to keep text clear.
        let baseX = 0;
        // --- sizing ---
        const resize = () => {
          const w = host.clientWidth || 1;
          const h = host.clientHeight || 1;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.position.z = w / h < 0.9 ? 8.6 : 7.2;
          baseX = window.innerWidth >= 1024 ? 0.55 : 0;
          camera.updateProjectionMatrix();
        };
        const ro = new ResizeObserver(() => {
          resize();
          renderOnce();
        });
        ro.observe(host);
        resize();

        // --- interaction state ---
        const pointer = { x: 0, y: 0 };
        const smooth = { x: 0, y: 0 };
        let scrollP = 0;
        const onPointer = (e: PointerEvent) => {
          if (e.pointerType === "touch") return;
          pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
          pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
        };
        const onScroll = () => {
          scrollP = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
        };

        // --- render ---
        const clock = new THREE.Clock();
        let raf = 0;
        let inView = true;
        let tabVisible = !document.hidden;

        const frame = (dt: number, t: number) => {
          smooth.x += (pointer.x - smooth.x) * Math.min(1, dt * 3);
          smooth.y += (pointer.y - smooth.y) * Math.min(1, dt * 3);
          group.rotation.y = t * 0.22 + smooth.x * 0.45 + scrollP * 1.4;
          group.rotation.x = smooth.y * 0.25 - scrollP * 0.35;
          knot.rotation.z = t * 0.08;
          ring.rotation.z = -t * 0.12;
          group.position.x = baseX;
          group.position.y = Math.sin(t * 0.6) * 0.08 + scrollP * 0.6;
          const s = 1 - scrollP * 0.18;
          group.scale.setScalar(s);
          renderer.render(scene, camera);
        };
        function renderOnce() {
          if (reduceMotion || !running()) frame(0, 1.6);
        }
        const running = () => inView && tabVisible && !reduceMotion;
        const loop = () => {
          raf = 0;
          if (!running()) return;
          frame(Math.min(clock.getDelta(), 0.05), clock.elapsedTime);
          raf = requestAnimationFrame(loop);
        };
        const start = () => {
          if (!raf && running()) {
            clock.getDelta();
            raf = requestAnimationFrame(loop);
          }
        };

        const io = new IntersectionObserver(([e]) => {
          inView = e.isIntersecting;
          if (inView) start();
        });
        io.observe(host);
        const onVis = () => {
          tabVisible = !document.hidden;
          if (tabVisible) start();
        };
        document.addEventListener("visibilitychange", onVis);
        if (!reduceMotion) {
          window.addEventListener("pointermove", onPointer, { passive: true });
          window.addEventListener("scroll", onScroll, { passive: true });
        }

        const mo = new MutationObserver(applyTheme);
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

        const onLost = (e: Event) => {
          e.preventDefault();
          onFail();
        };
        renderer.domElement.addEventListener("webglcontextlost", onLost);

        applyTheme();
        onScroll();
        frame(0, 1.6); // first frame immediately, then fade in
        onReady();
        start();

        teardown = () => {
          cancelAnimationFrame(raf);
          io.disconnect();
          ro.disconnect();
          mo.disconnect();
          document.removeEventListener("visibilitychange", onVis);
          window.removeEventListener("pointermove", onPointer);
          window.removeEventListener("scroll", onScroll);
          renderer.domElement.removeEventListener("webglcontextlost", onLost);
          knotGeo.dispose();
          ringGeo.dispose();
          material.dispose();
          ringMat.dispose();
          envTex.dispose();
          pmrem.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
        if (disposed) teardown();
      } catch {
        onFail();
      }
    })();

    return () => {
      disposed = true;
      teardown();
    };
  }, [onReady, onFail]);

  return <div ref={hostRef} className="absolute inset-0" aria-hidden="true" />;
}
