export async function GET() {
  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;

  if (!apiKey || !baseId) {
    return Response.json({ error: "Missing env vars", apiKey: !!apiKey, baseId: !!baseId });
  }

  const res = await fetch(
    `https://api.airtable.com/v0/${baseId}/Items?sort%5B0%5D%5Bfield%5D=Created&sort%5B0%5D%5Bdirection%5D=desc`,
    { headers: { Authorization: `Bearer ${apiKey}` } }
  );

  const data = await res.json();
  return Response.json({ status: res.status, data });
}
