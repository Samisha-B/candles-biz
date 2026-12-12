export async function POST(req) {
  const body = await req.json();
  const { SUPABASE_URL, SUPABASE_SERVICE_KEY } = process.env;

  if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
    console.log("Wholesale inquiry received (local mode):", body);
    return Response.json({ ok: true });
  }

  const res = await fetch(`${SUPABASE_URL}/rest/v1/bulk_inquiries`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_SERVICE_KEY,
      Authorization: `Bearer ${SUPABASE_SERVICE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal"
    },
    body: JSON.stringify(body)
  });

  return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 500 });
}
