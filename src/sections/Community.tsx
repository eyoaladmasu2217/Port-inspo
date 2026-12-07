import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { communityCards } from "@/data/site";
import { fills } from "@/data/fills";
import { ArrowRight, Close } from "@/components/icons";
import { startScroll, stopScroll } from "@/lib/scroll";

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

function basePoint(i: number, n: number) {
  const y = 1 - (i / Math.max(1, n - 1)) * 2;
  const radius = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = GOLDEN * i;
  return { x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius };
}

type Rot = { yaw: number; pitch: number; vy: number; vx: number };

export function Community() {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rot = useRef<Rot>({ yaw: 0.35, pitch: -0.12, vy: 0, vx: 0 });
  const dragging = useRef(false);
  const moved = useRef(0);
  const justDragged = useRef(false);
  const pointerId = useRef<number | null>(null);
  const downIndex = useRef<number | null>(null);
  const last = useRef({ x: 0, y: 0 });
  const hovering = useRef(false);
  const size = useRef({ w: 0, h: 0 });
  const [selected, setSelected] = useState<number | null>(null);

  const points = useRef(communityCards.map((_, i) => basePoint(i, communityCards.length)));

  const project = useCallback(() => {
    const { w, h } = size.current;
    if (!w || !h) return;
    const { yaw, pitch } = rot.current;
    const radiusX = Math.min(w * 0.42, 680);
    const radiusY = Math.min(h * 0.44, 430);

    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);

    points.current.forEach((p, i) => {
      const el = cardRefs.current[i];
      if (!el) return;

      const x1 = p.x * cy + p.z * sy;
      const z1 = -p.x * sy + p.z * cy;
      const y1 = p.y;

      const y2 = y1 * cp - z1 * sp;
      const z2 = y1 * sp + z1 * cp;
      const x2 = x1;

      const norm = (z2 + 1) / 2; // 0 back .. 1 front
      const scale = 0.6 + 0.5 * norm;
      const px = x2 * radiusX;
      const py = y2 * radiusY;
      const opacity = 0.22 + 0.78 * norm;
      const blur = reduce ? 0 : (1 - norm) * 2.4;

      el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(2);
      el.style.zIndex = String(Math.round(norm * 100));
      el.style.filter = blur > 0.15 ? `blur(${blur.toFixed(1)}px)` : "";
    });
  }, [reduce]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => {
      size.current = { w: stage.clientWidth, h: stage.clientHeight };
      project();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);

    let raf = 0;
    const loop = () => {
      const r = rot.current;
      if (!dragging.current) {
        r.yaw += r.vy;
        r.pitch += r.vx;
        r.vy *= 0.94;
        r.vx *= 0.94;
        if (!hovering.current) r.yaw += 0.0014;
        r.pitch = Math.max(-0.9, Math.min(0.9, r.pitch));
      }
      project();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [project]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    dragging.current = true;
    moved.current = 0;
    justDragged.current = false;
    pointerId.current = e.pointerId;
    downIndex.current = null;
    const target = e.target as HTMLElement;
    const card = target.closest<HTMLElement>(".globe-card");
    if (card && card.dataset.index != null) {
      downIndex.current = Number(card.dataset.index);
    }
    last.current = { x: e.clientX, y: e.clientY };
    stageRef.current?.setPointerCapture(e.pointerId);
    stageRef.current?.setAttribute("data-dragging", "true");
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current || pointerId.current !== e.pointerId) return;
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    last.current = { x: e.clientX, y: e.clientY };
    moved.current += Math.abs(dx) + Math.abs(dy);

    const r = rot.current;
    const dyaw = dx * 0.009;
    const dpitch = -dy * 0.007;
    r.yaw += dyaw;
    r.pitch += dpitch;
    r.vy = dyaw * 0.55;
    r.vx = dpitch * 0.55;
    r.pitch = Math.max(-0.9, Math.min(0.9, r.pitch));

    if (moved.current > 6) justDragged.current = true;
  };

  const endDrag = () => {
    dragging.current = false;
    pointerId.current = null;
    stageRef.current?.removeAttribute("data-dragging");
  };

  const onPointerUp = () => {
    const idx = downIndex.current;
    const openIdx = !justDragged.current ? idx : null;
    endDrag();
    downIndex.current = null;
    justDragged.current = false;
    if (openIdx !== null) setSelected(openIdx);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      rot.current.vy += e.key === "ArrowLeft" ? -0.08 : 0.08;
    }
  };

  const open = (i: number) => {
    if (justDragged.current) {
      justDragged.current = false;
      return;
    }
    setSelected(i);
  };

  useEffect(() => {
    if (selected === null) return;
    stopScroll();
    document.body.style.overflow = "hidden";
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onEsc);
    return () => {
      window.removeEventListener("keydown", onEsc);
      document.body.style.overflow = "";
      startScroll();
    };
  }, [selected]);

  const tilt = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragging.current || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--tilt-x", `${((0.5 - ny) * 10).toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${((nx - 0.5) * 10).toFixed(2)}deg`);
    el.style.setProperty("--light-x", `${(nx * 100).toFixed(1)}%`);
    el.style.setProperty("--light-y", `${(ny * 100).toFixed(1)}%`);
  };

  const untilt = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    el.style.removeProperty("--tilt-x");
    el.style.removeProperty("--tilt-y");
  };

  const active = selected !== null ? communityCards[selected] : null;

  return (
    <section className="community" id="community" aria-labelledby="community-title">
      <div
        className="globe-stage"
        ref={stageRef}
        role="group"
        tabIndex={0}
        aria-label="Community photo globe. Drag or use the arrow keys to turn it, and choose a photo to open it."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={endDrag}
        onPointerEnter={() => (hovering.current = true)}
        onPointerLeave={() => (hovering.current = false)}
        onKeyDown={onKeyDown}
      >
        <div className="globe-centre">
          <h2 className="globe-title" id="community-title">
            <span>Beyond</span>
            <span className="em">the work</span>
          </h2>
          <p className="globe-dek">
            Evenings, workshops and meetups I host for designers and builders —
            rooms worth showing up for.
          </p>
          <a
            className="globe-pills"
            href="https://lu.ma"
            target="_blank"
            rel="noreferrer"
          >
            <span className="pill">Join a night</span>
            <span className="pill round" aria-hidden="true">
              <span className="forward">
                <ArrowRight width={18} height={18} />
              </span>
            </span>
          </a>
        </div>

        {communityCards.map((card, i) => (
          <button
            type="button"
            key={card.id}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="globe-card"
            data-index={i}
            aria-label={`Open ${card.caption}`}
            onClick={() => open(i)}
            onPointerMove={tilt}
            onPointerLeave={untilt}
          >
            <span className="globe-face">
              <span
                className="fill"
                style={{ background: fills[card.fill] }}
              />
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="lb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="lb-backdrop" onClick={() => setSelected(null)} />
            <motion.div
              className="lb-viewer"
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="lb-media">
                <span
                  className="fill"
                  style={{ background: fills[active.fill] }}
                />
              </div>
              <button
                type="button"
                className="lb-close"
                onClick={() => setSelected(null)}
                aria-label="Close photo"
                autoFocus
              >
                <Close width={16} height={16} />
              </button>
              <p className="lb-caption">{active.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
