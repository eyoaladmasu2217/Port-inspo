import { Link } from "react-router-dom";
import { ArrowLeft } from "@/components/icons";

export function NotFound() {
  return (
    <div className="page-pad">
      <Link className="detail-back" to="/">
        <ArrowLeft width={16} height={16} /> Home
      </Link>
      <h1 className="page-title" style={{ marginTop: 24 }}>
        404 — <span className="em">dog not found.</span>
      </h1>
      <p className="page-lead">
        This page wandered off. The work is back on the home page, where it
        belongs.
      </p>
    </div>
  );
}
