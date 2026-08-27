import { useOutletContext } from "react-router-dom";
import type { LegalDocument } from "../types";

export function DocumentOverview() {
  const { doc } = useOutletContext<{ doc: LegalDocument }>();
  return (
    <div>
      <h1>{doc.title}</h1>
      {doc.licenseNote && <p className="license-note">{doc.licenseNote}</p>}
      <p>Оберіть розділ у навігації ліворуч, щоб переглянути його зміст.</p>
    </div>
  );
}
