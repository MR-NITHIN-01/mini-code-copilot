export async function generateCodeApi(payload: {
  prompt: string;
  language?: string;
}) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE}/api/generate`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: payload.prompt,
        language: payload.language || "javascript"
      })
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "API error");
  }

  return data;
}
