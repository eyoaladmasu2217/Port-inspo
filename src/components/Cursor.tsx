import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useFinePointer } from "@/lib/media";

export function Cursor() {
  const fine = useFinePointer();
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const ready = useRef(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 32, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 320, damping: 32, mass: 0.5 });
  const dotX = useSpring(x, { stiffness: 900, damping: 55, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 900, damping: 55, mass: 0.2 });

  useEffect(() => {
    if (!fine) return;

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!ready.current) {
        ready.current = true;
        setVisible(true);
      }
    };

    const onOver = (e: PointerEvent) => {
      const el = e.target as HTMLElement | null;
      const interactive = el?.closest(
        "a, button, [role='button'], [data-cursor='hover']",
      );
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [fine, x, y]);

  if (!fine) return null;

  return (
    <div
      className="cursor"
      aria-hidden="true"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className={`cursor-ring${hovering ? " is-active" : ""}`}
        style={{ x: ringX, y: ringY }}
      />
      <motion.div className="cursor-dot" style={{ x: dotX, y: dotY }} />
    </div>
  );
}
