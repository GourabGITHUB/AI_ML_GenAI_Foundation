export type ThemeMode = 'light' | 'dark' | 'sepia' | 'contrast';

export type FontFamily = 'serif' | 'sans' | 'mono' | 'dyslexic';

export interface ReaderSettings {
  fontSize: number; // in px, e.g., 18
  lineHeight: number; // unitless, e.g., 1.7
  contentWidth: number; // in px, e.g., 760
  fontFamily: FontFamily;
  theme: ThemeMode;
  justifyText: boolean;
  smoothScroll: boolean;
}

export type HighlightColor = 'yellow' | 'green' | 'blue' | 'purple' | 'pink';

export interface Highlight {
  id: string;
  text: string;
  color: HighlightColor;
  sectionId: string;
  sectionTitle: string;
  note?: string;
  createdAt: number;
}

export interface Bookmark {
  id: string;
  sectionId: string;
  sectionTitle: string;
  note?: string;
  createdAt: number;
}

export interface Note {
  id: string;
  text: string;
  sectionId: string;
  sectionTitle: string;
  selectedText?: string;
  createdAt: number;
  updatedAt: number;
}

export interface SearchMatch {
  id: string;
  sectionId: string;
  sectionTitle: string;
  nodeIndex: number;
  matchText: string;
  contextBefore: string;
  contextAfter: string;
}

export interface ConceptDefinition {
  id: string;
  term: string;
  summary: string;
  targetSectionId: string;
}

export type ContentNodeType = 
  | 'paragraph'
  | 'bullet_list'
  | 'numbered_list'
  | 'table'
  | 'code_block'
  | 'callout'
  | 'math_formula'
  | 'qa_pair'
  | 'subheading'
  | 'line_map_table';

export interface TableColumn {
  key: string;
  header: string;
}

export interface TableRow {
  [key: string]: string;
}

export interface ContentNode {
  id: string;
  type: ContentNodeType;
  text?: string;
  items?: string[];
  code?: string;
  language?: string;
  tableData?: {
    headers: string[];
    rows: (string | { text: string; subtext?: string })[][];
  };
  qa?: {
    question: string;
    answer: string;
  };
  calloutType?: 'info' | 'warning' | 'insight' | 'formula';
  subheadingTitle?: string;
}

export interface DocumentSection {
  id: string;
  number?: string;
  title: string;
  level: 1 | 2 | 3;
  nodes: ContentNode[];
  subsections?: DocumentSection[];
}
