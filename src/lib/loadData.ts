import type { LegalDocument, Section } from "../types";

const modules = import.meta.glob("../data/documents/*.json", { eager: true }) as Record<
  string,
  { default: LegalDocument }
>;

export const documents: LegalDocument[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.shortTitle.localeCompare(b.shortTitle, "uk"));

export function getDocument(docId: string): LegalDocument | undefined {
  return documents.find((d) => d.id === docId);
}

export function flattenSections(sections: Section[], depth = 0): Array<{ section: Section; depth: number }> {
  const out: Array<{ section: Section; depth: number }> = [];
  for (const s of sections) {
    out.push({ section: s, depth });
    if (s.children?.length) {
      out.push(...flattenSections(s.children, depth + 1));
    }
  }
  return out;
}

export function findSection(doc: LegalDocument, sectionId: string): Section | undefined {
  const flat = flattenSections(doc.sections);
  return flat.find((f) => f.section.id === sectionId)?.section;
}

export interface SearchHit {
  doc: LegalDocument;
  section: Section;
}

export function searchAll(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits: SearchHit[] = [];
  for (const doc of documents) {
    for (const { section } of flattenSections(doc.sections)) {
      const haystack = `${section.number} ${section.title} ${section.text ?? ""}`.toLowerCase();
      if (haystack.includes(q)) {
        hits.push({ doc, section });
      }
    }
  }
  return hits;
}
