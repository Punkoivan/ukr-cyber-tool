// Схема бібліотек, сумісна з форматом CISO Assistant (intuitem/ciso-assistant-community),
// щоб дані фреймворків можна було обмінювати з тим проєктом без конвертації.
// Довідково: backend/library/libraries/*.yaml у репозиторії ciso-assistant.

export type ContentStatus =
  | "official" // дослівний офіційний текст
  | "summary" // стислий виклад, не дослівна цитата
  | "title-only" // лише назва/ідентифікатор (напр. через авторське право ISO)
  | "todo"; // заглушка, контент ще не наповнено

export interface ImplementationGroupDefinition {
  ref_id: string;
  name: string;
  description?: string;
}

export interface RequirementNode {
  urn: string;
  assessable: boolean;
  depth: number;
  parent_urn?: string;
  ref_id: string;
  name: string;
  description?: string;
  implementation_groups?: string[];
  /** Локальне розширення поза стандартною схемою CISO Assistant. */
  content_status?: ContentStatus;
}

export interface Framework {
  urn: string;
  ref_id: string;
  name: string;
  description?: string;
  implementation_groups_definition?: ImplementationGroupDefinition[];
  requirement_nodes: RequirementNode[];
}

export interface FrameworkLibrary {
  urn: string;
  locale: string;
  ref_id: string;
  name: string;
  description?: string;
  copyright?: string;
  version?: number;
  publication_date?: string;
  provider?: string;
  packager?: string;
  /** Локальні розширення поза стандартною схемою CISO Assistant. */
  short_name?: string;
  doc_number?: string;
  source_url?: string;
  license_note?: string;
  objects: { framework: Framework };
}

export type MappingRelationship =
  | "intersect"
  | "subset"
  | "superset"
  | "equal"
  | "not_related";

export interface RequirementMapping {
  source_requirement_urn: string;
  target_requirement_urn: string;
  relationship: MappingRelationship;
  rationale?: string;
}

export interface RequirementMappingSet {
  urn: string;
  ref_id: string;
  name: string;
  description?: string;
  source_framework_urn: string;
  target_framework_urn: string;
  requirement_mappings: RequirementMapping[];
}

export interface MappingLibrary {
  urn: string;
  locale: string;
  ref_id: string;
  name: string;
  description?: string;
  dependencies?: string[];
  objects: { requirement_mapping_sets: RequirementMappingSet[] };
}
