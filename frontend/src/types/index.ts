export interface ResearchRequest {
  query: string;
  max_results?: number;
  report_length?: 'short' | 'medium' | 'long';
}

export interface ResearchResponse {
  report: string;
  sources: Array<{
    title: string;
    url: string;
  }>;
  verified: boolean;
  timestamp: string;
  status?: string;
  error?: string;
}

export interface StreamUpdate {
  type: 'status' | 'source' | 'complete' | 'error';
  message?: string;
  node?: string;
  url?: string;
  report?: string;
  sources?: Array<{
    title: string;
    url: string;
  }>;
  verified?: boolean;
  timestamp?: string;
}

export interface AgentLog {
  id: string;
  timestamp: string;
  message: string;
  node?: string;
  type: 'status' | 'source' | 'complete' | 'error';
}
