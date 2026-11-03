export type ResourceId = 'ai-people' | 'innovation-audit';

interface ResourceDeliveryRequest {
  name: string;
  email: string;
  resource: ResourceId;
  website?: string;
}

interface ResourceDeliveryResponse {
  ok?: boolean;
  message?: string;
}

export async function deliverResource(request: ResourceDeliveryRequest): Promise<void> {
  const response = await fetch('/api/send-resource.php', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    keepalive: true,
    body: JSON.stringify(request),
  });

  const result = await response.json().catch(() => ({})) as ResourceDeliveryResponse;

  if (!response.ok || !result.ok) {
    throw new Error(result.message || 'We could not send the guide. Please try again.');
  }
}
