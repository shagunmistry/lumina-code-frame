export enum AIActionType {
  REFACTOR = "refactor",
  ADD_TYPES = "add_types",
  FIX_BUGS = "fix_bugs",
  EXPLAIN = "explain",
  SUGGEST = "suggest",
}

export type ThemeType =
  | "neon"
  | "sunset"
  | "ocean"
  | "forest"
  | "noir"
  | "graphite"
  | "midnight"
  | "warm"
  | "bumblebee";
export type PaddingType = "sm" | "md" | "lg" | "xl";

export interface CodeFrameProps {
  /** The source code to display */
  code: string;
  /** Programming language for syntax highlighting (default: "typescript") */
  language?: string;
  /** Filename shown in window header (default: "Untitled-1") */
  title?: string;
  /** Visual theme preset (default: "neon") */
  theme?: ThemeType;
  /** Padding size around the code frame (default: "md") */
  padding?: PaddingType;
  /** Show line numbers in the code display (default: true) */
  showLineNumbers?: boolean;
  /** Allow editing the code directly (default: false) */
  isEditable?: boolean;
  /** Wrap long lines instead of horizontal scroll (default: false) */
  wrapLongLines?: boolean;
  /** Google Gemini API key for AI features (optional) */
  apiKey?: string;
  /** Callback function when code is modified */
  onCodeChange?: (newCode: string) => void;
}
