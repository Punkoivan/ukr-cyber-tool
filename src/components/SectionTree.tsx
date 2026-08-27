import { NavLink } from "react-router-dom";
import type { Section } from "../types";

function TreeNode({ docId, section, depth }: { docId: string; section: Section; depth: number }) {
  return (
    <div style={{ marginLeft: depth * 12 }}>
      <NavLink
        to={`/doc/${docId}/${section.id}`}
        className={({ isActive }) => "tree-link" + (isActive ? " tree-link-active" : "")}
      >
        <span className="tree-number">{section.number}</span> {section.title}
      </NavLink>
      {section.children?.map((child) => (
        <TreeNode key={child.id} docId={docId} section={child} depth={depth + 1} />
      ))}
    </div>
  );
}

export function SectionTree({ docId, sections }: { docId: string; sections: Section[] }) {
  return (
    <nav className="section-tree">
      {sections.map((s) => (
        <TreeNode key={s.id} docId={docId} section={s} depth={0} />
      ))}
    </nav>
  );
}
