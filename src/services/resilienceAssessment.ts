import type { ResilienceDimensionId, ResiliencePillarId } from '@/data/resilienceAssessment';

export interface ResilienceAssessmentResult {
  name: string;
  email: string;
  score: number;
  level: string;
  dimensions: Record<ResilienceDimensionId, number>;
  pillars: Record<ResiliencePillarId, number>;
  topResources: string[];
  leverageDimension: string;
}

interface ResilienceAssessmentResponse {
  ok?: boolean;
  message?: string;
}

type ResilienceAssessmentRequest =
  | { event: 'started'; name: string; email: string; website?: string }
  | ({ event: 'completed'; website?: string } & ResilienceAssessmentResult);

async function submitResilienceAssessment(request: ResilienceAssessmentRequest): Promise<void> {
  const response = await fetch('/api/resilience-assessment.php', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    keepalive: true,
    body: JSON.stringify(request),
  });

  const result = await response.json().catch(() => ({})) as ResilienceAssessmentResponse;

  if (!response.ok || !result.ok) {
    throw new Error(result.message || 'We could not save your resilience assessment. Please try again.');
  }
}

export function recordResilienceAssessmentStart(name: string, email: string): Promise<void> {
  return submitResilienceAssessment({ event: 'started', name, email });
}

export function recordResilienceAssessmentComplete(data: ResilienceAssessmentResult): Promise<void> {
  return submitResilienceAssessment({ event: 'completed', ...data });
}

