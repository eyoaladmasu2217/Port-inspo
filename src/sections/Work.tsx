import { Link } from "react-router-dom";
import { work } from "@/data/work";
import { experiments } from "@/data/site";
import { fills } from "@/data/fills";
import { ArrowUpRight } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";

export function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="section-head">
        <div>
          <p className="kicker" style={{ marginBottom: 14 }}>
            Selected work
          </p>
          <h2 id="work-title">
            Things I&apos;ve <span className="em">shipped</span>
          </h2>
        </div>
        <span className="count">03 / 2025—26</span>
      </div>

      <div className="work-grid">
        <div>
          {work.map((item, i) => (
            <Reveal key={item.slug} delay={i * 0.05}>
              <article className="study">
                <Link
                  to={`/work/${item.slug}`}
                  className="study-link"
                  aria-label={`${item.title} — ${item.kicker}`}
                >
                  <div className="study-card">
                    <div className="study-media">
                      <span
                        className="fill"
                        style={{ background: fills[item.fill] }}
                      />
                      <span className="study-word em" aria-hidden="true">
                        {item.slug}
                      </span>
                      <span className="study-index" aria-hidden="true">
                        0{i + 1}
                      </span>
                    </div>
                    <span className="view-pill">
                      <span className="view-label">View</span>
                      <span className="view-arrow">
                        <ArrowUpRight width={16} height={16} />
                      </span>
                    </span>
                  </div>

                  <div className="study-caption">
                    <div className="tags">
                      {item.tags.map((t) => (
                        <span className="tag" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3 className="study-title">{item.title}</h3>
                    <p className="study-people">
                      {item.kicker} — {item.year}
                    </p>
                  </div>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Stagger className="wall" delay={0.05}>
          {experiments.map((exp) => (
            <StaggerItem key={exp.id}>
              <Link
                to="/play"
                className="tile"
                aria-label={`${exp.title}, ${exp.kind}`}
              >
                <span className="tile-face">
                  <span
                    className="fill"
                    style={{ background: fills[exp.fill] }}
                  />
                </span>
                <span className="tile-label">
                  {exp.title} · {exp.kind}
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
