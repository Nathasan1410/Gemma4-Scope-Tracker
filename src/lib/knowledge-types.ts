export type KnowledgeCategory =
  | "Master Handbook"
  | "Reels & X Validations"
  | "Agencies & Benchmarks"
  | "Sales, Pricing & Outreach"
  | "Market & Geo Research"
  | "Leads & Pre-Builds"
  | "Handoffs & Transcripts";

export type KnowledgeLink = {
  label: string;
  url: string;
};

export type KnowledgeDoc = {
  id: string;
  slug: string;
  title: string;
  category: KnowledgeCategory;
  pinned: boolean;
  summary: string;
  publicPath: string;
  repoPath: string;
  updatedAt: string;
  sizeKb: number;
  wordCount: number;
  linkCount: number;
  links: KnowledgeLink[];
  searchText: string;
};

export type KnowledgeStats = {
  totalDocs: number;
  totalUniqueLinks: number;
  totalWords: number;
  generatedAt: string;
};

export type KnowledgeManifest = {
  categories: KnowledgeCategory[];
  stats: KnowledgeStats;
  docs: KnowledgeDoc[];
};
