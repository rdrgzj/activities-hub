export type SectionKind =
  | "address"
  | "advisory"
  | "bold"
  | "callout"
  | "capacity"
  | "caption"
  | "code"
  | "contact"
  | "contactEmail"
  | "contactTitle"
  | "detail"
  | "email"
  | "emphasis"
  | "footnote"
  | "guide"
  | "heading"
  | "label"
  | "lead"
  | "noteGroup"
  | "noteTitle"
  | "notes"
  | "notesTitle"
  | "paragraph"
  | "primaryEmail"
  | "procedure"
  | "section"
  | "subheading";

type Cell = string | {
  content: Content;
  colSpan?: number;
  rowSpan?: number;
  total?: boolean;
  rate?: boolean;
};

export type Content =
  | string
  | Content[]
  | { kind: SectionKind; content: Content }
  | { kind: "link"; url: string; content: Content }
  | { kind: "table"; headers: Cell[][]; rows: Cell[][] }
  | { kind: "steps" | "rules" | "requirements" | "duties" | "noteList" | "bullets"; items: Content[] };

export interface Guide {
  title: string;
  content: Content;
}
