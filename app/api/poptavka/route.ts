import { NextResponse } from "next/server";

/**
 * Příjem poptávek z formulářů.
 * Nastavte LEAD_WEBHOOK_URL (např. Make/Zapier/CRM) a poptávky se přepošlou jako JSON.
 * Bez nastavení se jen zalogují (vhodné pro pracovní doménu).
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const lead = { ...body, receivedAt: new Date().toISOString(), source: req.headers.get("referer") };
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) });
    if (!r.ok) return NextResponse.json({ ok: false }, { status: 502 });
  } else {
    console.log("[poptavka]", JSON.stringify(lead));
  }
  return NextResponse.json({ ok: true });
}
