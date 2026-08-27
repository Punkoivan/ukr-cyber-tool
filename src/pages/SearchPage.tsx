import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { searchAll } from "../lib/loadData";

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const initial = params.get("q") ?? "";
  const [query, setQuery] = useState(initial);

  const hits = searchAll(query);

  return (
    <div>
      <h1>Пошук</h1>
      <input
        autoFocus
        className="search-input"
        placeholder="Введіть термін, номер статті або назву..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setParams(e.target.value ? { q: e.target.value } : {});
        }}
      />
      <ul className="search-results">
        {hits.map(({ doc, section }) => (
          <li key={`${doc.id}-${section.id}`}>
            <Link to={`/doc/${doc.id}/${section.id}`}>
              <strong>{doc.shortTitle}</strong> — {section.number} {section.title}
            </Link>
          </li>
        ))}
        {query && hits.length === 0 && <li className="no-results">Нічого не знайдено.</li>}
      </ul>
    </div>
  );
}
