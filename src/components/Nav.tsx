import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { useInk, inks } from "@/lib/ink";
import { scrollToTarget, scrollToTop, stopScroll, startScroll } from "@/lib/scroll";
import { Magnetic } from "./Magnetic";
import { ArrowUpRight } from "./icons";

const sections = [
  { id: "work", label: "Work" },
  { id: "values", label: "Values" },
  { id: "community", label: "Community" },
  { id: "writing", label: "Writing" },
  { id: "talk", label: "Small talk" },
];

export function Nav() {
  const { ink, setInk } = useInk();
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 12);
    setHidden(latest > previous && latest > 320 && !menuOpen);
  });

  useEffect(() => {
    if (location.pathname !== "/") {
      setActive("");
      return;
    }
    const ids = sections.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    if (menuOpen) {
      stopScroll();
      document.body.style.overflow = "hidden";
    } else {
      startScroll();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const go = (id: string) => {
    setMenuOpen(false);
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }
    scrollToTarget(`#${id}`, { offset: -60 });
  };

  return (
    <>
      <header
        className="nav"
        data-scrolled={scrolled}
        data-hidden={hidden}
      >
        <a
          className="nav-brand"
          href="/"
          onClick={(e) => {
            e.preventDefault();
            scrollToTop();
            if (location.pathname !== "/") navigate("/");
          }}
          aria-label="Eyoal, home"
        >
          Eyoal<span className="em">.</span>
        </a>

        <nav className="nav-links" aria-label="Sections">
          {sections.map((s) => (
            <button
              key={s.id}
              className="nav-link"
              data-active={active === s.id}
              onClick={() => go(s.id)}
            >
              {s.label}
            </button>
          ))}
        </nav>

        <div className="nav-right">
          <div className="ink-switcher" role="group" aria-label="Accent colour">
            <span className="ink-label">Ink</span>
            {inks.map((item) => (
              <button
                key={item.id}
                className="ink-dot"
                data-active={ink === item.id}
                style={{ background: item.color }}
                onClick={() => setInk(item.id)}
                aria-label={`Use ${item.label} accent`}
                aria-pressed={ink === item.id}
              />
            ))}
          </div>

          <Magnetic strength={0.25}>
            <a
              className="nav-cta"
              href="mailto:hello@eyoal.design"
            >
              Get in touch <ArrowUpRight width={15} height={15} />
            </a>
          </Magnetic>

          <button
            className="nav-burger"
            data-open={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="mobile-nav" aria-label="Mobile sections">
              {sections.map((s, i) => (
                <motion.a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(s.id);
                  }}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.05, duration: 0.5 }}
                >
                  {s.label}
                  <span className="em">0{i + 1}</span>
                </motion.a>
              ))}
            </nav>
            <div className="mobile-meta">
              <span>hello@eyoal.design</span>
              <div className="ink-switcher" aria-label="Accent colour">
                {inks.map((item) => (
                  <button
                    key={item.id}
                    className="ink-dot"
                    data-active={ink === item.id}
                    style={{ background: item.color }}
                    onClick={() => setInk(item.id)}
                    aria-label={`Use ${item.label} accent`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
