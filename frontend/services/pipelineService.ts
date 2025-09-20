import type { CustomNode, CustomEdge, PipelineAnalysis } from '../types';

// Backend API configuration
const API_BASE_URL = 'http://127.0.0.1:8000';
const ENDPOINTS = {
  ANALYZE_PIPELINE: '/pipelines/parse',
} as const;

/**
 * Pipeline service for communicating with the backend API.
 * Handles pipeline submission and analysis.
 */
class PipelineService {
  private async makeRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`Request to ${url} failed:`, error);
      throw new Error(
        error instanceof Error 
          ? error.message 
          : 'Failed to connect to the pipeline analysis service'
      );
    }
  }

  /**
   * Submits a pipeline for analysis and validation.
   * Returns metrics about the pipeline structure and DAG validity.
   */
  async analyzePipeline(nodes: CustomNode[], edges: CustomEdge[]): Promise<PipelineAnalysis> {
    return this.makeRequest<PipelineAnalysis>(ENDPOINTS.ANALYZE_PIPELINE, {
      method: 'POST',
      body: JSON.stringify({ nodes, edges }),
    });
  }
}

// Export singleton instance
const pipelineService = new PipelineService();

/**
 * Submits a pipeline for backend analysis.
 * @deprecated Use pipelineService.analyzePipeline instead for better error handling
 */
export const submitPipeline = (nodes: CustomNode[], edges: CustomEdge[]): Promise<PipelineAnalysis> => {
  return pipelineService.analyzePipeline(nodes, edges);
};

export { pipelineService };
export default pipelineService;
