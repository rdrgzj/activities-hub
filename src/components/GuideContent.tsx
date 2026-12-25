import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Content } from "../data/guide";

const sections = {
  address: ["p", "italic"],
  advisory: ["p", "text-xs text-amber-700 font-medium mb-2"],
  bold: ["strong", ""],
  callout: ["div", "p-3 bg-brand-white border-l-4 border-brand-red font-sans text-s text-brand-black rounded-r-lg space-y-1"],
  capacity: ["span", "font-normal text-xs text-gray-500"],
  caption: ["p", "font-medium text-xs text-gray-600 mb-2"],
  code: ["code", ""],
  contact: ["div", "bg-gray-50 border border-gray-200 p-3 rounded-lg text-gray-700"],
  contactEmail: ["span", "font-mono bg-gray-100 px-1 rounded"],
  contactTitle: ["h4", "font-semibold text-gray-800 mb-1 text-base"],
  detail: ["p", "mt-1"],
  email: ["span", "break-all"],
  emphasis: ["em", ""],
  footnote: ["p", "text-gray-600 text-xs italic"],
  guide: ["div", "space-y-4 text-sm"],
  heading: ["h4", "font-semibold text-base mb-1"],
  label: ["p", "mt-2 font-medium"],
  lead: ["p", "mb-2"],
  noteGroup: ["div", "pt-2 border-t border-amber-200/60"],
  noteTitle: ["h5", "font-semibold text-sm text-amber-900 mb-1"],
  notes: ["div", "mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-3"],
  notesTitle: ["h4", "font-semibold text-base text-amber-900"],
  paragraph: ["p", ""],
  primaryEmail: ["span", "break-all font-bold"],
  procedure: ["div", "space-y-3 text-sm font-sans text-brand-black"],
  section: ["div", ""],
  subheading: ["h4", "font-bold mb-1"],
} as const;

const lists = {
  steps: "list-decimal pl-5 space-y-2",
  rules: "list-disc pl-5 space-y-2 leading-relaxed",
  requirements: "list-disc pl-5 mt-1 space-y-1",
  duties: "list-disc pl-5 mt-2 space-y-1",
  noteList: "list-disc pl-5 space-y-1.5 text-sm text-gray-700",
  bullets: "list-disc pl-5 space-y-1",
};

type Table = Extract<Content, { kind: "table" }>;

function renderRows(rows: Table["rows"], header = false) {
  const Cell = header ? "th" : "td";
  return rows.map((row, index) => (
    <tr key={index} className={row.length === 1 ? "bg-gray-50 font-semibold" : "border-b border-gray-100"}>
      {row.map((value, column) => {
        const cell = typeof value === "string" ? { content: value } : value;
        return (
          <Cell
            key={column}
            colSpan={cell.colSpan}
            rowSpan={cell.rowSpan}
            className={`p-2 border-gray-200 not-last:border-r ${cell.rate ? "pl-4" : ""} ${cell.total ? "font-medium" : ""} ${row.length > 1 && (column > 0 || index > 0 && header) ? "text-center" : ""}`}
          >
            {render(cell.content)}
          </Cell>
        );
      })}
    </tr>
  ));
}

function render(node: Content): ReactNode {
  if (typeof node === "string") return node === "\n" ? <br /> : node;
  if (Array.isArray(node)) {
    return node.map((child, index) => <Fragment key={index}>{render(child)}</Fragment>);
  }
  if ("items" in node) {
    const List = node.kind === "steps" ? "ol" : "ul";
    return (
      <List className={lists[node.kind]}>
        {node.items.map((item, index) => <li key={index}>{render(item)}</li>)}
      </List>
    );
  }
  if (node.kind === "table") {
    return (
      <div className="overflow-x-auto border border-gray-200 rounded-lg my-2">
        <table className="w-full text-left border-collapse text-xs md:text-sm">
          <thead className="bg-gray-100 border-b border-gray-200">{renderRows(node.headers, true)}</thead>
          <tbody>{renderRows(node.rows)}</tbody>
        </table>
      </div>
    );
  }
  if (node.kind === "link") {
    if (node.url.startsWith("/")) {
      return <Link to={node.url} className="font-bold text-brand-red underline hover:text-brand-black">{render(node.content)}</Link>;
    }
    return (
      <a
        href={node.url}
        target={node.url.startsWith("mailto:") ? undefined : "_blank"}
        rel="noopener noreferrer"
        className="text-blue-600 underline break-words"
      >
        {render(node.content)}
      </a>
    );
  }
  const [Tag, className] = sections[node.kind];
  return <Tag className={className}>{render(node.content)}</Tag>;
}

export function GuideContent({ content }: { content: Content }) {
  return <>{render(content)}</>;
}
