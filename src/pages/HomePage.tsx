import { Link } from "react-router-dom";
import { documents } from "../lib/loadData";

const TYPE_LABELS: Record<string, string> = {
  law: "Закон",
  bylaw: "Підзаконний акт",
  "std-tzi": "НД ТЗІ / Держспецзв'язку",
  "std-intl": "Міжнародний стандарт",
  "std-nbu": "Стандарт НБУ",
};

export function HomePage() {
  return (
    <div>
      <h1>Довідник українського кіберзаконодавства</h1>
      <p className="lede">
        Аналог csf.tools для нормативної бази України: закони, НД ТЗІ, суміжні міжнародні
        стандарти та перехресні посилання між ними.
      </p>
      <div className="doc-grid">
        {documents.map((doc) => (
          <Link key={doc.id} to={`/doc/${doc.id}`} className="doc-card">
            <span className="doc-card-type">{TYPE_LABELS[doc.type] ?? doc.type}</span>
            <h2>{doc.shortTitle}</h2>
            <p>{doc.title}</p>
            {doc.number && (
              <span className="doc-card-meta">
                № {doc.number}
                {doc.date ? ` · ${doc.date}` : ""}
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
