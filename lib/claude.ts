export interface ClaudeRequest {
  prompt: string;
  model?: string;
  maxTokens?: number;
  systemPrompt?: string;
}

export interface ClaudeResponse {
  response: string;
  usage: {
    input_tokens: number;
    output_tokens: number;
  };
  model: string;
}

export async function askClaude(params: ClaudeRequest): Promise<ClaudeResponse> {
  const response = await fetch('/api/claude', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(params),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to get response from Claude');
  }

  return response.json();
}
