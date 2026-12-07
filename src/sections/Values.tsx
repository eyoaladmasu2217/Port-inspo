import { values } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function Values() {
  return (
    <section className="section values" id="values" aria-labelledby="values-title">
      <div className="section-head">
        <div>
          <p className="kicker" style={{ marginBottom: 14 }}>
            How I work
          </p>
          <h2 id="values-title">
            Four values, <span className="em">in order</span>
          </h2>
        </div>
        <span className="count">01 — 04</span>
      </div>

      <div className="value-list">
        {values.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.06}>
            <div className="value-item">
              <span className="value-num">0{i + 1}</span>
              <h3 className="value-title">
                {v.title} <span className="em">{v.em}</span>
              </h3>
              <p className="value-desc">{v.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
