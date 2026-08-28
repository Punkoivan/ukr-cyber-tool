import { load as loadYaml } from "js-yaml";
import type {
  FrameworkLibrary,
  MappingLibrary,
  RequirementNode,
} from "./ciso-schema";
import type { CrossReference, LegalDocument, Section } from "../types";

const frameworkModules = import.meta.glob("../data/frameworks/*.yaml", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

const mappingModules = import.meta.glob("../data/mappings/*.yaml", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

const frameworkLibraries: FrameworkLibrary[] = Object.values(frameworkModules).map(
  (raw) => loadYaml(raw) as FrameworkLibrary,
);

const mappingLibraries: MappingLibrary[] = Object.values(mappingModules).map(
  (raw) => loadYaml(raw) as MappingLibrary,
);

/** urn вимоги -> { doc ref_id, node ref_id } для розв'язання посилань з мапінгів. */
const urnIndex = new Map<string, { docId: string; sectionId: string }>();
for (const lib of frameworkLibraries) {
  for (const node of lib.objects.framework.requirement_nodes) {
    urnIndex.set(node.urn, { docId: lib.objects.framework.ref_id, sectionId: node.ref_id });
  }
}

/** urn вимоги -> перехресні посилання, зібрані з усіх mapping-бібліотек (в обидва боки). */
const refsByUrn = new Map<string, CrossReference[]>();
function addRef(fromUrn: string, toUrn: string, note?: string) {
  const target = urnIndex.get(toUrn);
  if (!target) return;
  const list = refsByUrn.get(fromUrn) ?? [];
  list.push({ docId: target.docId, sectionId: target.sectionId, note });
  refsByUrn.set(fromUrn, list);
}
for (const lib of mappingLibraries) {
  for (const set of lib.objects.requirement_mapping_sets) {
    for (const m of set.requirement_mappings) {
      addRef(m.source_requirement_urn, m.target_requirement_urn, m.rationale);
      addRef(m.target_requirement_urn, m.source_requirement_urn, m.rationale);
    }
  }
}

function buildTree(nodes: RequirementNode[]): Section[] {
  const byUrn = new Map<string, Section>();
  const roots: Section[] = [];

  for (const node of nodes) {
    byUrn.set(node.urn, {
      id: node.ref_id,
      number: node.ref_id,
      title: node.name,
      status: node.content_status ?? "official",
      text: node.description,
      refs: refsByUrn.get(node.urn),
      children: [],
    });
  }

  for (const node of nodes) {
    const section = byUrn.get(node.urn)!;
    if (node.parent_urn && byUrn.has(node.parent_urn)) {
      byUrn.get(node.parent_urn)!.children!.push(section);
    } else {
      roots.push(section);
    }
  }

  // прибираємо порожні масиви children для охайності дерева
  for (const section of byUrn.values()) {
    if (section.children?.length === 0) delete section.children;
  }

  return roots;
}

const TYPE_BY_PROVIDER_HINT: Record<string, LegalDocument["type"]> = {
  "Верховна Рада України": "law",
  "ISO/IEC": "std-intl",
  "Державна служба спеціального зв'язку та захисту інформації України": "std-tzi",
};

export const documents: LegalDocument[] = frameworkLibraries
  .map((lib): LegalDocument => {
    const fw = lib.objects.framework;
    return {
      id: fw.ref_id,
      title: fw.name,
      shortTitle: lib.short_name ?? lib.name,
      type: TYPE_BY_PROVIDER_HINT[lib.provider ?? ""] ?? "bylaw",
      issuer: lib.provider ?? "",
      number: lib.doc_number,
      date: lib.publication_date,
      sourceUrl: lib.source_url,
      licenseNote: lib.license_note,
      sections: buildTree(fw.requirement_nodes),
    };
  })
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
