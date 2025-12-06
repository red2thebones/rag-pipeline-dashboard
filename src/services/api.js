import axios from 'axios';

// API endpoints using relative paths for reverse proxy - HL
const QDRANT_BASE_URL = '/api/qdrant';
const OLLAMA_BASE_URL = '/api/ollama';
const GPU_API_URL = '/api';
const SEARCH_STATS_URL = '/api';

// Create axios instances with timeout
const qdrantClient = axios.create({
  baseURL: QDRANT_BASE_URL,
  timeout: 5000,
});

const ollamaClient = axios.create({
  baseURL: OLLAMA_BASE_URL,
  timeout: 5000,
});

// GPU client using relative /api/gpu path - HL
const gpuClient = axios.create({
  baseURL: GPU_API_URL,
  timeout: 5000,
});

// Search stats client using relative /api/stats path - HL
const searchStatsClient = axios.create({
  baseURL: SEARCH_STATS_URL,
  timeout: 5000,
});

/**
 * Fetch Qdrant cluster and collection info
 * Returns: { vectorCount, storageGb, indexStatus, queryLatencyMs }
 */
export async function fetchQdrantStatus() {
  const startTime = performance.now();

  // Get cluster info and collections
  const [clusterResponse, collectionsResponse] = await Promise.all([
    qdrantClient.get('/'),
    qdrantClient.get('/collections'),
  ]);

  const queryLatencyMs = Math.round(performance.now() - startTime);

  // Calculate totals across all collections
  let vectorCount = 0;
  let storageBytes = 0;
  let allIndexed = true;

  const collections = collectionsResponse.data.result?.collections || [];

  // Fetch details for each collection
  const collectionDetails = await Promise.all(
    collections.map(col => qdrantClient.get(`/collections/${col.name}`))
  );

  for (const detail of collectionDetails) {
    const info = detail.data.result;
    vectorCount += info.points_count || 0;

    // Estimate storage from segments if available
    if (info.segments_count) {
      // Rough estimate: ~1KB per vector for typical embeddings
      storageBytes += (info.points_count || 0) * 1024;
    }

    // Check indexing status
    if (info.status !== 'green') {
      allIndexed = false;
    }
  }

  const storageGb = parseFloat((storageBytes / (1024 * 1024 * 1024)).toFixed(2));
  const indexStatus = allIndexed ? 'ready' : 'indexing';

  return {
    vectorCount,
    storageGb,
    indexStatus,
    queryLatencyMs,
  };
}

/**
 * Fetch Ollama models and status
 * Returns: { activeModel, queueDepth, avgInferenceMs, requestsPerMinute }
 */
export async function fetchOllamaStatus() {
  const startTime = performance.now();

  // Get running models (ps) and available models (tags)
  const [psResponse, tagsResponse] = await Promise.all([
    ollamaClient.get('/api/ps'),
    ollamaClient.get('/api/tags'),
  ]);

  const avgInferenceMs = Math.round(performance.now() - startTime);

  const runningModels = psResponse.data.models || [];
  const availableModels = tagsResponse.data.models || [];

  // Determine active model - prefer running model, fallback to first available
  let activeModel = 'none';
  if (runningModels.length > 0) {
    activeModel = runningModels[0].name || runningModels[0].model || 'unknown';
  } else if (availableModels.length > 0) {
    activeModel = availableModels[0].name || 'available';
  }

  // Queue depth from running models (Ollama doesn't expose queue directly)
  // Use number of running models as proxy
  const queueDepth = runningModels.length;

  // Requests per minute - Ollama doesn't track this, return 0 or estimate
  const requestsPerMinute = 0;

  return {
    activeModel,
    queueDepth,
    avgInferenceMs,
    requestsPerMinute,
  };
}

/**
 * Check if Qdrant is reachable
 */
export async function checkQdrantHealth() {
  try {
    await qdrantClient.get('/');
    return true;
  } catch {
    return false;
  }
}

/**
 * Check if Ollama is reachable
 */
export async function checkOllamaHealth() {
  try {
    await ollamaClient.get('/api/tags');
    return true;
  } catch {
    return false;
  }
}

/**
 * Fetch GPU status for PC1 from /api/gpu - HL
 * API returns: { gpus: [{ name, utilization, memoryUsed, memoryTotal, temperature }] }
 * Returns: { id, name, utilization, memoryUsed, memoryTotal, temperature }
 */
export async function fetchGpuPc1Status() {
  const response = await gpuClient.get('/gpu');
  const data = response.data;

  // Extract first GPU from gpus array - HL
  const gpu = data.gpus?.[0] || data;

  // Map API response to expected GPU format - HL
  return {
    id: 0,
    name: gpu.name || 'RTX 3090 (PC1)',
    utilization: gpu.utilization ?? 0,
    memoryUsed: gpu.memoryUsed ?? 0,
    memoryTotal: gpu.memoryTotal ?? 24,
    temperature: gpu.temperature ?? 0,
  };
}

/**
 * Fetch search stats from /api/stats - HL
 * API returns: { search_time, results_count, emails_count, pdfs_count, search_duration_seconds, reranking_used, llm_answer_used, diversity_ratio }
 */
export async function fetchSearchStats() {
  const response = await searchStatsClient.get('/stats');
  const data = response.data;

  // Return raw API data - HL
  return {
    searchTime: data.search_time || 'N/A',
    resultsCount: data.results_count ?? 0,
    emailsCount: data.emails_count ?? 0,
    pdfsCount: data.pdfs_count ?? 0,
    searchDuration: data.search_duration_seconds ?? 0,
    rerankingUsed: data.reranking_used ?? false,
    llmAnswerUsed: data.llm_answer_used ?? false,
    diversityRatio: data.diversity_ratio ?? 0,
  };
}
