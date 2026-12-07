import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getWork, work } from "@/data/work";
import { fills } from "@/data/fills";
import { ArrowLeft, ArrowRight } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { NotFound } from "./NotFound";

export function WorkDetail() {
  const { slug } = useParams();
  const item = slug ? getWork(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (item) document.title = `${item.title} — Eyoal`;
    return () => {
      document.title = "Eyoal — design engineer";
    };
  }, [item]);

  if (!item) return <NotFound />;

  const index = work.findIndex((w) => w.slug === item.slug);
  const next = work[(index + 1) % work.length];

  return (
    <article className="detail">
      <div className="detail-hero">
        <Link className="detail-back" to="/">
          <ArrowLeft width={16} height={16} /> All work
        </Link>
        <p className="kicker">{item.kicker}</p>
        <h1 className="detail-title">{item.title}</h1>
        <div className="detail-meta">
          <span>{item.year}</span>
          <span aria-hidden="true">·</span>
          <span>{item.tags.join(", ")}</span>
        </div>
        <p className="detail-lead">{item.lead}</p>
      </div>

      <Reveal>
        <div className="detail-cover">
          <span className="fill" style={{ background: fills[item.fill] }} />
          <span className="study-word em" aria-hidden="true">
            {item.slug}
          </span>
        </div>
      </Reveal>

      <div className="detail-results">
        {item.results.map((r) => (
          <div key={r.label}>
            <span className="r-value">{r.value}</span>
            <span className="r-label">{r.label}</span>
          </div>
        ))}
      </div>

      <div className="detail-body">
        {item.body.map((block, i) => {
          if (block.type === "h2")
            return <h2 key={i}>{block.text}</h2>;
          if (block.type === "pull")
            return (
              <p className="pull" key={i}>
                {block.text}
              </p>
            );
          return <p key={i}>{block.text}</p>;
        })}
      </div>

      <Link className="detail-next" to={`/work/${next.slug}`}>
        <div>
          <p className="label">Next project</p>
          <p className="next-title">{next.title}</p>
        </div>
        <ArrowRight width={22} height={22} />
      </Link>
    </article>
  );
}
