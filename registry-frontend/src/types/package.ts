export interface Package {
  name: string;
  description?: string;
  url: string;
  clone_url: string;
  created_at: string;
  updated_at: string;
}

export interface PackageDetails extends Package {
  readme?: string;
  version?: string;
  author?: string;
  license?: string;
  repository?: string;
  homepage?: string;
  keywords?: string[];
  dependencies?: Record<string, string>;
}

export interface SearchResult {
  packages: Package[];
  total: number;
  page: number;
  limit: number;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}