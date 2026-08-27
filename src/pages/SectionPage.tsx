import { Link, Navigate, useOutletContext, useParams } from "react-router-dom";
import type { LegalDocument } from "../types";
import { findSection, getDocument } from "../lib/loadData";
import { StatusBadge } from "../components/StatusBadge";

export function SectionPage() {
  const { doc } = useOutletContext<{ doc: LegalDocument }>();
  const { sectionId } = useParams<{ sectionId: string }>();
  const section = sectionId ? findSection(doc, sectionId) : undefined;

  if (!section) {
    return <Navigate to={`/doc/${doc.id}`} replace />;
  }

  return (
    <article>
      <header className="section-header">
        <span className="tree-number">{section.number}</span>
        <h1>{section.title}</h1>
        <StatusBadge status={section.status} />
      </header>

      {section.status === "summary" && doc.licenseNote && (
        <p className="license-note">{doc.licenseNote}</p>
      )}
      {section.status === "title-only" && doc.licenseNote && (
        <p className="license-note">{doc.licenseNote}</p>
      )}
      {section.status === "todo" && (
        <p className="todo-note">Контент цього розділу ще не наповнено.</p>
      )}

      {section.text && <p className="section-text">{section.text}</p>}

      {section.refs && section.refs.length > 0 && (
        <div className="refs-block">
          <h3>Перехресні посилання</h3>
          <ul>
            {section.refs.map((ref, i) => {
              const refDoc = getDocument(ref.docId);
              const refSection = refDoc ? findSection(refDoc, ref.sectionId) : undefined;
              return (
                <li key={i}>
                  <Link to={`/doc/${ref.docId}/${ref.sectionId}`}>
                    {refDoc?.shortTitle ?? ref.docId} — {refSection?.number} {refSection?.title}
                  </Link>
                  {ref.note && <span className="ref-note"> ({ref.note})</span>}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </article>
  );
}
