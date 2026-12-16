import { getStore } from "../lib/netlify-blobs/main.js";

const headers = {
  "Content-Type": "application/json",
  "Cache-Control": "no-store, max-age=0",
};
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers });

// Shared sold status for the whole site, stored in Netlify Blobs.
// GET                          -> { soldIds }
// POST { pin, action: "check" } -> { ok: true } or 401
// POST { pin, id, sold }        -> marks one item sold (true) or available (false), returns { soldIds }
export default async (request) => {
  const store = getStore("rrco-shared-inventory");
  const readSold = async () => (await store.get("sold-ids", { type: "json" })) || [];

  if (request.method === "GET") return json({ soldIds: await readSold() });
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let body;
  try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400); }

  const expectedPin = process.env.RRCO_ADMIN_PIN || process.env.ADMIN_PIN;
  if (!expectedPin) return json({ error: "Admin PIN is not configured" }, 500);
  if (typeof body.pin !== "string" || body.pin !== expectedPin) return json({ error: "Unauthorized" }, 401);

  if (body.action === "check") return json({ ok: true });

  const id = Number(body.id);
  if (!Number.isInteger(id) || typeof body.sold !== "boolean") return json({ error: "Invalid request" }, 400);

  const current = new Set(await readSold());
  if (body.sold) current.add(id); else current.delete(id);
  const soldIds = [...current];
  await store.setJSON("sold-ids", soldIds);
  return json({ soldIds });
};
