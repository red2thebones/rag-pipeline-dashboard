export const mockPipelineStatus = {
  documents: {
    total: 1450000,
    processed: 1423847,
    failed: 312,
    queued: 25841,
    processingRate: 847
  },
  gpus: [
    {
      id: 0,
      name: "RTX 3090 (PC1)",
      utilization: 87,
      memoryUsed: 18.2,
      memoryTotal: 24,
      temperature: 72
    },
    {
      id: 1,
      name: "RTX 3090 (PC2)",
      utilization: 91,
      memoryUsed: 19.1,
      memoryTotal: 24,
      temperature: 74
    }
  ],
  qdrant: {
    vectorCount: 2847293,
    storageGb: 12.4,
    indexStatus: "ready",
    queryLatencyMs: 23
  },
  ollama: {
    activeModel: "nomic-embed-text",
    queueDepth: 12,
    avgInferenceMs: 145,
    requestsPerMinute: 423
  },
  recentErrors: [
    { id: 1, filename: "contract_2019_corrupted.pdf", error: "PDF parsing failed", timestamp: "2024-01-15T14:32:00Z" },
    { id: 2, filename: "email_archive_47.eml", error: "Encoding not supported", timestamp: "2024-01-15T14:28:00Z" },
    { id: 3, filename: "scan_0034.pdf", error: "OCR timeout", timestamp: "2024-01-15T14:15:00Z" }
  ]
};