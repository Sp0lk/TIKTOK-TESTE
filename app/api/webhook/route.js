export async function GET() {
  try {
    const url = process.env.WEBHOOK_URL;
    const res = await fetch(url);
    const json = await res.json();
    return Response.json({ requests: json.data ?? [] });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
