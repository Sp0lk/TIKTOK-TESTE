export async function GET() {
  try {
    const res = await fetch(process.env.WEBHOOK_URL);
    const json = await res.json();
    const logs = json.data ?? [];

    const campaigns = [];
    const adsets = [];
    const creatives = [];
    const events = [];
    const sales = [];

    logs.forEach((req) => {
      let body = {};
      try { body = JSON.parse(req.content); } catch {}

      if (body.campaign_name) {
        campaigns.push({
          name: body.campaign_name,
          clicks: body.clicks ?? 0,
          ic: body.ic ?? 0,
          purchases: body.purchases ?? 0,
          revenue: body.revenue ?? 0
        });
      }

      if (body.event) {
        events.push({
          event: body.event,
          clickid: body.clickid ?? "",
          timestamp: req.timestamp
        });
      }

      if (body.order_id) {
        sales.push({
          timestamp: req.timestamp,
          order_id: body.order_id,
          offer_name: body.offer_name ?? "Indefinido",
          amount: Number(body.amount ?? 0),
          email: body.email ?? ""
        });
      }
    });

    const stats = {
      totalClicks: campaigns.reduce((a, b) => a + b.clicks, 0),
      totalIC: events.filter((e) => e.event === "InitiateCheckout").length,
      totalPurchases: sales.length,
      totalRevenue: sales.reduce((a, s) => a + s.amount, 0)
    };

    return Response.json({
      stats,
      campaigns,
      adsets,
      creatives,
      events,
      sales,
      raw: logs
    });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
