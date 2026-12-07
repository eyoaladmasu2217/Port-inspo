import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "@/components/icons";
import { values } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function About() {
  useEffect(() => {
    document.title = "About — Eyoal";
    window.scrollTo(0, 0);
    return () => {
      document.title = "Eyoal — design engineer";
    };
  }, []);

  return (
    <div className="page-pad">
      <Link className="detail-back" to="/">
        <ArrowLeft width={16} height={16} /> Home
      </Link>

      <Reveal>
        <h1 className="page-title" style={{ marginTop: 24 }}>
          I design the interface and <span className="em">build the thing.</span>
        </h1>
        <p className="page-lead">
          I&apos;m Eyoal, a design engineer based in Europe. I work where the
          picture meets the code: leading with the interface, then building the
          system that carries it. The aim is always the same — make complicated
          products feel obvious, and leave a little joy in the details.
        </p>
      </Reveal>

      <div className="prose">
        <h2>How I got here</h2>
        <p>
          I started at the design end and kept walking toward the code. Four
          years in, the most useful thing I can do is remove the handoff where
          intention quietly leaks — designing a screen and shipping it myself,
          so what you see is what you get.
        </p>
        <p>
          Most of my work is with small teams building ambitious products. I
          prototype in the product&apos;s own code, keep the system honest, and
          care about the last ten percent that makes the other ninety feel
          finished.
        </p>

        <h2>What I believe</h2>
        <p>
          A system with a feeling. Precision with imperfection. Utility with
          intention. I set the rules, then break one on purpose, so you can tell
          a person made it.
        </p>
      </div>

      <div className="value-list" style={{ marginTop: 56 }}>
        {values.map((v, i) => (
          <div className="value-item" key={v.title}>
            <span className="value-num">0{i + 1}</span>
            <h3 className="value-title">
              {v.title} <span className="em">{v.em}</span>
            </h3>
            <p className="value-desc">{v.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
