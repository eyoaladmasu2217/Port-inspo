import { Link } from "react-router-dom";
import { notes } from "@/data/notes";
import { ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

export function Writing() {
  return (
    <section className="section" id="writing" aria-labelledby="writing-title">
      <div className="section-head">
        <div>
          <p className="kicker" style={{ marginBottom: 14 }}>
            Writing
          </p>
          <h2 id="writing-title">
            Taste <span className="em">notes</span>
          </h2>
        </div>
        <span className="count">Short essays on craft</span>
      </div>

      <div className="note-list">
        {notes.map((note, i) => (
          <Reveal key={note.slug} delay={i * 0.04} y={16}>
            <Link className="note" to={`/notes/${note.slug}`}>
              <span className="note-year">{note.year}</span>
              <span className="note-body">
                <span className="note-title">{note.title}</span>
                <span className="note-dek">{note.dek}</span>
              </span>
              <span className="note-arrow">
                <ArrowUpRight width={18} height={18} />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
