export interface AssessmentResult {
  name: string;
  email: string;
  score: number;
  level: string;
  dimensions: {
    adaptiveLeadership: number;
    networkIntelligence: number;
    innovationExecution: number;
    strategicThinking: number;
    learningArchitecture: number;
  };
  weakestDimension: string;
}

interface AssessmentResponse {
  ok?: boolean;
  message?: string;
}

type AssessmentRequest =
  | { event: 'started'; name: string; email: string; website?: string }
  | ({ event: 'completed'; website?: string } & AssessmentResult);

async function recordAssessment(request: AssessmentRequest): Promise<void> {
  const response = await fetch('/api/assessment.php', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    keepalive: true,
    body: JSON.stringify(request),
  });

  const result = await response.json().catch(() => ({})) as AssessmentResponse;

  if (!response.ok || !result.ok) {
    throw new Error(result.message || 'We could not save your assessment. Please try again.');
  }
}

/** Records the lead before the first assessment question is shown. */
export function recordAssessmentStart(name: string, email: string): Promise<void> {
  return recordAssessment({ event: 'started', name, email });
}

/** Saves the final scores and moves the contact to the appropriate Brevo list. */
export function recordAssessmentComplete(data: AssessmentResult): Promise<void> {
  return recordAssessment({ event: 'completed', ...data });
}
