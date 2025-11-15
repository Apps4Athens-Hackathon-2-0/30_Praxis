# Claude API Usage

This project includes a scalable API endpoint for interacting with Claude AI.

## Setup

Add your Anthropic API key to your `.env` file:

```
ANTHROPIC_API_KEY=sk-ant-...
```

## API Endpoint

**Endpoint:** `POST /api/claude`

**Request Body:**
```json
{
  "prompt": "Your question or prompt here",
  "model": "claude-3-5-sonnet-20241022",
  "maxTokens": 1024
}
```

**Response:**
```json
{
  "response": "Claude's response text",
  "usage": {
    "input_tokens": 10,
    "output_tokens": 50
  },
  "model": "claude-3-5-sonnet-20241022"
}
```

## Frontend Usage

### Using the helper function:

```typescript
import { askClaude } from '@/lib/claude';

const response = await askClaude({
  prompt: 'What is the capital of France?'
});

console.log(response.response);
```

### With custom parameters:

```typescript
import { askClaude } from '@/lib/claude';

const response = await askClaude({
  prompt: 'Explain quantum computing in simple terms',
  model: 'claude-3-5-sonnet-20241022',
  maxTokens: 2048
});

console.log(response.response);
```

### React Component Example:

```typescript
'use client';

import { useState } from 'react';
import { askClaude } from '@/lib/claude';

export default function ChatComponent() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const result = await askClaude({ prompt });
      setResponse(result.response);
    } catch (error) {
      console.error('Error:', error);
      setResponse('Failed to get response');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask Claude anything..."
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Loading...' : 'Ask Claude'}
        </button>
      </form>
      {response && <div>{response}</div>}
    </div>
  );
}
```

## Available Models

- `claude-3-5-sonnet-20241022` (default, recommended)
- `claude-3-opus-20240229`
- `claude-3-sonnet-20240229`
- `claude-3-haiku-20240307`

## Notes

- Default model is Claude 3.5 Sonnet (latest)
- Default max tokens is 1024
- The API returns usage statistics for monitoring costs
- All errors are handled gracefully with appropriate status codes

