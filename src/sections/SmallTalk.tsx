import { ArrowUpRight } from "@/components/icons";
import { Magnetic } from "@/components/Magnetic";
import { Reveal } from "@/components/Reveal";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "X", href: "https://x.com" },
  { label: "GitHub", href: "https://github.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "Read.cv", href: "https://read.cv" },
];

export function SmallTalk() {
  return (
    <section className="section smalltalk" id="talk" aria-labelledby="talk-title">
      <Reveal>
        <p className="kicker" style={{ marginBottom: 18 }}>
          Small talk
        </p>
        <h2 className="contact-title" id="talk-title">
          Have something worth making?{" "}
          <span className="em">Let&apos;s make it sing.</span>
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="contact-row">
          <Magnetic strength={0.2}>
            <a className="contact-email" href="mailto:hello@eyoal.design">
              hello@eyoal.design
              <ArrowUpRight width={22} height={22} />
            </a>
          </Magnetic>

          <div className="socials">
            {socials.map((s) => (
              <a
                key={s.label}
                className="social"
                href={s.href}
                target="_blank"
                rel="noreferrer"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
