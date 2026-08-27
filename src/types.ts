// Модель даних довідника українського кіберзаконодавства та стандартів.

export type DocumentType =
  | "law" // закон України
  | "bylaw" // підзаконний акт (постанова КМУ, наказ тощо)
  | "std-tzi" // НД ТЗІ / стандарт Держспецзв'язку
  | "std-intl" // міжнародний стандарт (ISO/IEC тощо)
  | "std-nbu"; // стандарт/положення НБУ

export type ContentStatus =
  | "official" // дослівний офіційний текст
  | "summary" // стислий виклад / переказ, не дослівна цитата
  | "title-only" // лише назва/ідентифікатор (напр. через авторське право ISO)
  | "todo"; // заглушка, контент ще не наповнено

export interface CrossReference {
  /** id документа з іншого файлу в src/data/documents */
  docId: string;
  /** id розділу всередині цього документа */
  sectionId: string;
  /** пояснення характеру зв'язку, напр. "деталізує", "відповідає контролю" */
  note?: string;
}

export interface Section {
  id: string;
  /** номер/позначення, напр. "Стаття 1", "Розділ 2.1", "A.5.1" */
  number: string;
  title: string;
  status: ContentStatus;
  text?: string;
  children?: Section[];
  refs?: CrossReference[];
}

export interface LegalDocument {
  id: string;
  title: string;
  shortTitle: string;
  type: DocumentType;
  issuer: string;
  number?: string;
  date?: string;
  sourceUrl?: string;
  /** попередження щодо ліцензії/авторського права контенту документа */
  licenseNote?: string;
  sections: Section[];
}
