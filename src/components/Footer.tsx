import { scrollToTop } from "@/lib/scroll";
import { Magnetic } from "./Magnetic";
import { ArrowUp } from "./icons";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "X", href: "https://x.com" },
  { label: "GitHub", href: "https://github.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "Read.cv", href: "https://read.cv" },
];

export function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} Eyoal. Set in Geist &amp; Instrument Serif.</span>
      <span className="status">
        <span className="dot" /> Available for select work
      </span>
      <div className="socials">
        {socials.map((s) => (
          <a key={s.label} className="social" href={s.href} target="_blank" rel="noreferrer">
            {s.label}
          </a>
        ))}
      </div>
      <Magnetic strength={0.3}>
        <button className="to-top" onClick={scrollToTop}>
          Back to top <ArrowUp />
        </button>
      </Magnetic>
    </footer>
  );
}
