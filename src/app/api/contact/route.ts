const LIMITS = { name: 120, contact: 200, message: 5000 };

type Payload = { name?: unknown; contact?: unknown; message?: unknown };

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const name = clean(body.name, LIMITS.name);
  const contact = clean(body.contact, LIMITS.contact);
  const message = clean(body.message, LIMITS.message);

  if (!name || !contact || message.length < 10) {
    return Response.json({ error: "invalid_input" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;

  if (!apiKey || !to) {
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  const from = process.env.CONTACT_FROM ?? "onboarding@resend.dev";
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        subject: `New question from ${name}`,
        text: `Name: ${name}\nContact: ${contact}\n\n${message}`,
        ...(isEmail ? { reply_to: contact } : {}),
      }),
    });

    if (!res.ok) {
      return Response.json({ error: "send_failed" }, { status: 502 });
    }
  } catch {
    return Response.json({ error: "send_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
