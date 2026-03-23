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

// API Request/Response types

/** POST /api/reports — Create a new report */
export interface CreateReportRequest {
  projectName: string;
  url: string;
  scores: LighthouseScores;
  lhVersion: string;
  formFactor?: "mobile" | "desktop";
}

/** GET /api/projects/:id/reports — Query parameters */
export interface ReportQueryParams {
  startDate?: string;
  endDate?: string;
  url?: string;
  formFactor?: "mobile" | "desktop";
}

/** Standard API response wrapper */
export interface ApiResponse<T> {
  data: T;
  meta?: {
    total: number;
    page: number;
    pageSize: number;
  };
}

/** Standard API error response */
export interface ApiError {
  statusCode: number;
  error: string;
  message: string;
}
