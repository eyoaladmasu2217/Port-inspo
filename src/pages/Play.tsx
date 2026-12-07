import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "@/components/icons";
import { experiments } from "@/data/site";
import { fills } from "@/data/fills";
import { Stagger, StaggerItem } from "@/components/Reveal";

export function Play() {
  useEffect(() => {
    document.title = "Play — Eyoal";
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

      <h1 className="page-title" style={{ marginTop: 24 }}>
        Small things <span className="em">made to feel right.</span>
      </h1>
      <p className="page-lead">
        Experiments, interface studies and motion made between projects. Not
        everything has to be animation-heavy — but it does have to be considered.
      </p>

      <Stagger className="play-grid" delay={0.05}>
        {experiments.map((exp) => (
          <StaggerItem key={exp.id}>
            <div className="play-tile">
              <span className="fill" style={{ background: fills[exp.fill] }} />
              <span className="pkind">{exp.kind}</span>
              <span className="plabel">{exp.title}</span>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
