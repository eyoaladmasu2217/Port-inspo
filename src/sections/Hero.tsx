import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "@/components/icons";
import { scrollToTarget } from "@/lib/scroll";

const words = [
  { text: "Design" },
  { text: "engineer", em: true },
];

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.09, delayChildren: 0.15 },
    },
  };

  const item = {
    hidden: { y: "115%" },
    show: {
      y: "0%",
      transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  const fade = {
    hidden: { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-inner">
        <motion.p
          className="hero-kicker kicker"
          variants={fade}
          initial={reduce ? false : "hidden"}
          animate="show"
          transition={{ delay: 0.05 }}
        >
          Eyoal — design engineer, Europe
        </motion.p>

        <motion.h1
          className="hero-title"
          variants={container}
          initial={reduce ? false : "hidden"}
          animate="show"
          aria-label="Design engineer"
        >
          {words.map((w, i) => (
            <span className="word" key={i}>
              <motion.span
                variants={item}
                className={w.em ? "em" : undefined}
              >
                {w.text}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <div className="hero-bottom">
          <motion.p
            className="hero-sub"
            variants={fade}
            initial={reduce ? false : "hidden"}
            animate="show"
            transition={{ delay: 0.55 }}
          >
            I&apos;m Eyoal. I lead with the interface and build the system beneath
            it — turning complicated products into something people reach for
            without thinking. <strong>Design first, code all the way down.</strong>
          </motion.p>

          <motion.div
            className="hero-meta"
            variants={fade}
            initial={reduce ? false : "hidden"}
            animate="show"
            transition={{ delay: 0.7 }}
          >
            <span className="availability">
              <span className="pulse" /> Available for select work
            </span>
            <button
              className="hero-scroll"
              onClick={() => scrollToTarget("#work", { offset: -40 })}
            >
              See the work <ArrowRight width={15} height={15} />
            </button>
          </motion.div>
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        Scroll <span className="line" />
      </div>
    </section>
  );
}
