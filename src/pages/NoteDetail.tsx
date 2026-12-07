import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getNote, notes } from "@/data/notes";
import { fills } from "@/data/fills";
import { ArrowLeft, ArrowRight } from "@/components/icons";
import { NotFound } from "./NotFound";

export function NoteDetail() {
  const { slug } = useParams();
  const note = slug ? getNote(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
    window.scrollTo({ top: 0 });
    if (note) document.title = `${note.title} — Eyoal`;
    return () => {
      document.title = "Eyoal — design engineer";
    };
  }, [note]);

  if (!note) return <NotFound />;

  const index = notes.findIndex((n) => n.slug === note.slug);
  const next = notes[(index + 1) % notes.length];

  return (
    <article className="detail">
      <div className="detail-hero">
        <Link className="detail-back" to="/#writing">
          <ArrowLeft width={16} height={16} /> All writing
        </Link>
        <p className="kicker">
          Taste notes — {note.year}
        </p>
        <h1 className="detail-title">{note.title}</h1>
        <p className="detail-lead">{note.dek}</p>
      </div>

      <div className="detail-cover" style={{ aspectRatio: "2.4 / 1" }}>
        <span className="fill" style={{ background: fills[note.fill] }} />
      </div>

      <div className="detail-body">
        {note.body.map((block, i) => {
          if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
          if (block.type === "pull")
            return (
              <p className="pull" key={i}>
                {block.text}
              </p>
            );
          return <p key={i}>{block.text}</p>;
        })}
      </div>

      <Link className="detail-next" to={`/notes/${next.slug}`}>
        <div>
          <p className="label">Read next</p>
          <p className="next-title">{next.title}</p>
        </div>
        <ArrowRight width={22} height={22} />
      </Link>
    </article>
  );
}
