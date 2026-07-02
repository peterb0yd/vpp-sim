import OpenAI from 'openai'

export type OpenAIClientOptions = {
  apiKey?: string
  baseURL?: string
  organization?: string
  project?: string
}

let cachedClient: OpenAI | null = null

export function isOpenAIConfigured() {
  return Boolean(Bun.env.OPENAI_API_KEY)
}

export function createOpenAIClient(options: OpenAIClientOptions = {}) {
  const apiKey = options.apiKey ?? Bun.env.OPENAI_API_KEY

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY is required to use OpenAI helpers.')
  }

  return new OpenAI({
    apiKey,
    baseURL: options.baseURL ?? Bun.env.OPENAI_BASE_URL,
    organization: options.organization ?? Bun.env.OPENAI_ORGANIZATION,
    project: options.project ?? Bun.env.OPENAI_PROJECT,
  })
}

export function getOpenAIClient() {
  cachedClient ??= createOpenAIClient()

  return cachedClient
}
