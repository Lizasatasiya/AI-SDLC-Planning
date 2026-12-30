export async function checkApiHealth() {
  try {
    const response = await fetch('/api/health');
    if (!response.ok) {
      return { ok: false, configured: false };
    }
    return await response.json();
  } catch {
    return { ok: false, configured: false, offline: true };
  }
}

export async function classifyRequest(payload) {
  const response = await fetch('/api/stage1/classify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(
      data?.error || 'Unable to analyze the request right now. Please try again.'
    );
    error.code = data?.code || 'REQUEST_FAILED';
    error.status = response.status;
    throw error;
  }

  return data;
}
