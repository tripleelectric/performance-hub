export interface Project {
  id: string;
  name: string;
  url: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface LighthouseScores {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
}

// single lhci result
export interface LighthouseReport {
  id: string;
  projectId: string;
  url: string;
  scores: LighthouseScores;
  fetchedAt: Date;
  lhVersion: string;
  formFactor: "mobile" | "desktop";
}
