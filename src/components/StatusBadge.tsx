import type { ContentStatus } from "../types";

const LABELS: Record<ContentStatus, string> = {
  official: "офіційний текст",
  summary: "стислий виклад",
  "title-only": "лише назва",
  todo: "потребує наповнення",
};

export function StatusBadge({ status }: { status: ContentStatus }) {
  return <span className={`badge badge-${status}`}>{LABELS[status]}</span>;
}
