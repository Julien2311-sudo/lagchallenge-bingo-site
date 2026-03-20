export interface Env {
  BINGO_STATE: KVNamespace;
  BINGO_SYNC_TOKEN: string;
}

const STATE_KEY = "current";

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  const current = await env.BINGO_STATE.get(STATE_KEY);
  const body = current ?? JSON.stringify({
    running: false,
    teamMode: true,
    sequence: 0,
    lastClaimText: "",
    summary: "Noch keine Daten",
    cells: [],
    ranking: [],
    history: []
  });

  return new Response(body, {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
};

export const onRequestPost: PagesFunction<Env> = async ({ env, request }) => {
  const auth = request.headers.get("authorization") ?? "";
  const tokenHeader = request.headers.get("x-bingo-token") ?? "";
  const expected = env.BINGO_SYNC_TOKEN ?? "";

  const valid =
    (expected && auth === `Bearer ${expected}`) ||
    (expected && tokenHeader === expected);

  if (!valid) {
    return new Response("Unauthorized", { status: 401 });
  }

  const payload = await request.text();
  await env.BINGO_STATE.put(STATE_KEY, payload);

  return new Response(JSON.stringify({ ok: true }), {
    headers: { "content-type": "application/json; charset=utf-8" }
  });
};
