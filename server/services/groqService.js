import {
  ALLOWED_REQUEST_TYPES,
  STAGE1_SYSTEM_PROMPT,
  buildStage1UserPrompt,
} from '../prompts/stage1Prompt.js';

const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const DEFAULT_MODEL = 'openai/gpt-oss-120b';
const REQUEST_TIMEOUT_MS = 25000;

export function isGroqConfigured() {
  const key = process.env.GROQ_API_KEY;
  return Boolean(key && key.trim() && key.trim() !== 'your_groq_api_key_here');
}

export function getGroqModel() {
  return process.env.GROQ_MODEL?.trim() || DEFAULT_MODEL;
}

function stripJsonFences(text) {
  return text
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

function normalizeClassification(raw, fallbackInput) {
  const requestType = ALLOWED_REQUEST_TYPES.includes(raw?.requestType)
    ? raw.requestType
    : 'new_application';

  const confidence = ['high', 'medium', 'low'].includes(raw?.confidence)
    ? raw.confidence
    : 'medium';

  const projectNature =
    raw?.projectNature === 'new' || raw?.projectNature === 'existing'
      ? raw.projectNature
      : fallbackInput.userProjectNature || (requestType === 'new_application' ? 'new' : 'existing');

  const hasExistingCodebase =
    typeof raw?.hasExistingCodebase === 'boolean'
      ? raw.hasExistingCodebase
      : projectNature === 'existing'
        ? Boolean(fallbackInput.userHasExistingCodebase)
        : false;

  const keySignals = Array.isArray(raw?.keySignals)
    ? raw.keySignals.filter((item) => typeof item === 'string' && item.trim()).slice(0, 5)
    : [];

  const recommendedStagesToSkip = Array.isArray(raw?.recommendedStagesToSkip)
    ? raw.recommendedStagesToSkip
        .map((num) => Number(num))
        .filter((num) => Number.isInteger(num) && num >= 2 && num <= 9)
    : [];

  return {
    requestType,
    confidence,
    projectNature,
    hasExistingCodebase,
    summary:
      typeof raw?.summary === 'string' && raw.summary.trim()
        ? raw.summary.trim()
        : fallbackInput.requestText.slice(0, 180),
    reasoning:
      typeof raw?.reasoning === 'string' && raw.reasoning.trim()
        ? raw.reasoning.trim()
        : 'Classified based on the scope and phrasing of the project request.',
    keySignals,
    recommendedStagesToSkip: [...new Set(recommendedStagesToSkip)].sort((a, b) => a - b),
    planningFocus:
      typeof raw?.planningFocus === 'string' && raw.planningFocus.trim()
        ? raw.planningFocus.trim()
        : 'Tailor discovery and documentation depth to match the selected request type.',
  };
}

export async function classifyRequestWithGroq(input) {
  if (!isGroqConfigured()) {
    const error = new Error(
      'GROQ_API_KEY is not configured. Copy .env.example to .env, add your Groq API key, and restart the backend server.'
    );
    error.statusCode = 503;
    error.code = 'MISSING_API_KEY';
    throw error;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(GROQ_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY.trim()}`,
      },
      body: JSON.stringify({
        model: getGroqModel(),
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: STAGE1_SYSTEM_PROMPT },
          { role: 'user', content: buildStage1UserPrompt(input) },
        ],
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errorBody = await response.text().catch(() => '');
      let message = `Groq API request failed (${response.status}).`;
      try {
        const parsed = JSON.parse(errorBody);
        if (parsed?.error?.message) {
          message = parsed.error.message;
        }
      } catch {
        // Keep generic message
      }

      const error = new Error(message);
      error.statusCode = response.status === 429 ? 429 : 502;
      error.code = response.status === 429 ? 'RATE_LIMITED' : 'GROQ_ERROR';
      throw error;
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;

    if (!content) {
      const error = new Error('Groq returned an empty response. Please try again.');
      error.statusCode = 502;
      error.code = 'EMPTY_RESPONSE';
      throw error;
    }

    let parsed;
    try {
      parsed = JSON.parse(stripJsonFences(content));
    } catch {
      const error = new Error(
        'AI response could not be parsed as valid JSON. Please retry analysis.'
      );
      error.statusCode = 502;
      error.code = 'INVALID_JSON';
      throw error;
    }

    return {
      classification: normalizeClassification(parsed, input),
      model: data?.model || getGroqModel(),
      analyzedAt: new Date().toISOString(),
    };
  } catch (err) {
    if (err.name === 'AbortError') {
      const timeoutError = new Error(
        'Groq request timed out. Please try again in a moment.'
      );
      timeoutError.statusCode = 504;
      timeoutError.code = 'TIMEOUT';
      throw timeoutError;
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}
