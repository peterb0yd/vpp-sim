import type OpenAI from 'openai'
import type {
  Response,
  ResponseCreateParamsNonStreaming,
  ResponseFormatTextJSONSchemaConfig,
  ResponseInput,
} from 'openai/resources/responses/responses'
import { getOpenAIClient } from './client'

const DEFAULT_MODEL = Bun.env.OPENAI_MODEL ?? 'gpt-5.5'

type SharedResponseOptions = {
  client?: OpenAI
  instructions?: string
  maxOutputTokens?: number
  model?: string
  prompt: string | ResponseInput
  temperature?: number
}

export type CreateResponseOptions = SharedResponseOptions & {
  text?: ResponseCreateParamsNonStreaming['text']
}

export type GenerateJsonOptions<T> = SharedResponseOptions & {
  schema: ResponseFormatTextJSONSchemaConfig['schema']
  schemaDescription?: string
  schemaName: string
  strict?: boolean
  validate?: (value: unknown) => T
}

export async function createResponse({
  client = getOpenAIClient(),
  instructions,
  maxOutputTokens,
  model = DEFAULT_MODEL,
  prompt,
  temperature,
  text,
}: CreateResponseOptions): Promise<Response> {
  return client.responses.create({
    input: prompt,
    instructions,
    max_output_tokens: maxOutputTokens,
    model,
    stream: false,
    temperature,
    text,
  })
}

export async function generateText(options: CreateResponseOptions) {
  const response = await createResponse(options)

  return response.output_text
}

export async function generateJson<T = unknown>({
  schema,
  schemaDescription,
  schemaName,
  strict = true,
  validate,
  ...options
}: GenerateJsonOptions<T>): Promise<T> {
  const text = await generateText({
    ...options,
    text: {
      format: {
        description: schemaDescription,
        name: schemaName,
        schema,
        strict,
        type: 'json_schema',
      },
    },
  })

  let parsed: unknown

  try {
    parsed = JSON.parse(text)
  } catch {
    throw new Error(`OpenAI returned invalid JSON: ${text}`)
  }

  return validate ? validate(parsed) : (parsed as T)
}
