import { Navigate, Outlet, useParams } from "react-router-dom";
import { getDocument } from "../lib/loadData";
import { SectionTree } from "../components/SectionTree";

export function DocumentPage() {
  const { docId } = useParams<{ docId: string }>();
  const doc = docId ? getDocument(docId) : undefined;

  if (!doc) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="doc-layout">
      <aside className="doc-sidebar">
        <h2>{doc.shortTitle}</h2>
        {doc.number && (
          <p className="doc-meta">
            № {doc.number}
            {doc.date ? ` · ${doc.date}` : ""}
          </p>
        )}
        {doc.sourceUrl && (
          <a href={doc.sourceUrl} target="_blank" rel="noreferrer" className="doc-source-link">
            Офіційне джерело
          </a>
        )}
        <SectionTree docId={doc.id} sections={doc.sections} />
      </aside>
      <main className="doc-main">
        <Outlet context={{ doc }} />
      </main>
    </div>
  );
}
