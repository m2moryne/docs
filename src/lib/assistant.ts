/** Talks to OryneAI, the public assistant on the Oryne API. It needs no account. */

export const ASSISTANT_API_URL =
  (import.meta.env.VITE_ORYNE_API_URL as string | undefined) ??
  (import.meta.env.PROD ? 'https://testnet-apiv1.oryne.org' : 'http://localhost:8787')

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

/** One turn of a conversation with OryneAI. */
export type AssistantTurn = { role: 'user' | 'assistant'; content: string }

/** Asks OryneAI and streams its answer: `onText` gets each chunk as it arrives. */
export async function askOryneAI(messages: AssistantTurn[], onText: (chunk: string) => void, signal?: AbortSignal) {
  let response: Response
  try {
    response = await fetch(`${ASSISTANT_API_URL}/v1/assistant`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ messages }),
      signal,
    })
  } catch (error) {
    if (signal?.aborted) throw error
    throw new ApiError(`Can't reach OryneAI right now. Try again in a minute.`, 0)
  }

  if (!response.ok || !response.body) {
    const data = (await response.json().catch(() => ({}))) as { error?: string }
    throw new ApiError(data.error ?? `API error ${response.status}`, response.status)
  }

  // Server-sent events: blocks of "event: …" and "data: …" lines, separated by a blank line.
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader()
  let buffer = ''
  for (;;) {
    const { value, done } = await reader.read()
    if (done) break
    buffer += value.replace(/\r\n/g, '\n')
    let end: number
    while ((end = buffer.indexOf('\n\n')) !== -1) {
      const block = buffer.slice(0, end)
      buffer = buffer.slice(end + 2)
      const event = /^event: (.*)$/m.exec(block)?.[1]
      const data = block
        .split('\n')
        .filter((line) => line.startsWith('data: '))
        .map((line) => line.slice(6))
        .join('\n')
      if (event === 'text') onText(JSON.parse(data) as string)
      else if (event === 'error') throw new ApiError(JSON.parse(data) as string, 200)
      else if (event === 'done') return
    }
  }
  throw new ApiError('The answer was cut off. Try again.', 0)
}
