export type PasteSyntax =
  | "text"
  | "markdown"
  | "lua"
  | "cpp"
  | "c"
  | "python"
  | "javascript"
  | "typescript"
  | "json"
  | "ini"
  | "sql"
  | "html"
  | "css"
  | "bash"
  | "links";

export type PasteExpiry = "never" | "10m" | "1h" | "1d" | "7d" | "30d" | "burn";

export interface DetectedLink {
  url: string;
  provider: string;
  label: string;
}

export interface PasteItem {
  id: string;
  title: string;
  content: string;
  syntax: PasteSyntax;
  passwordHash?: string;
  passwordNormalizedHash?: string;
  passwordHint?: string;
  hasPassword: boolean;
  burnAfterRead: boolean;
  views: number;
  expiresAt: string | null;
  createdAt: string;
  sizeBytes: number;
  detectedLinks?: DetectedLink[];
}

export interface CreatePastePayload {
  title?: string;
  content: string;
  syntax?: PasteSyntax;
  password?: string;
  passwordHint?: string;
  expiry?: PasteExpiry;
}
