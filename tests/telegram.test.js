import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

const OWNER_CHAT_ID = "123456789";
const WEBHOOK_SECRET = "test-webhook-secret";
const BOT_TOKEN = "test-bot-token";

function createDatabase({ duplicate = false } = {}) {
  const calls = [];
  return {
    calls,
    prepare(sql) {
      let values = [];
      return {
        bind(...args) {
          values = args;
          return this;
        },
        async run() {
          calls.push({ sql, values });
          if (sql.startsWith("INSERT OR IGNORE INTO telegram_updates")) {
            return { success: true, meta: { changes: duplicate ? 0 : 1 } };
          }
          return { success: true, meta: { changes: 1 } };
        }
      };
    }
  };
}

function request(body, { method = "POST", secret = WEBHOOK_SECRET, contentType = "application/json" } = {}) {
  return new Request("https://manager.example/telegram/webhook", {
    method,
    headers: {
      ...(secret === null ? {} : { "X-Telegram-Bot-Api-Secret-Token": secret }),
      ...(contentType === null ? {} : { "Content-Type": contentType })
    },
    body: method === "GET" || method === "HEAD" ? undefined : body
  });
}

function configuredEnv(DB) {
  return {
    TELEGRAM_BOT_TOKEN: BOT_TOKEN,
    TELEGRAM_WEBHOOK_SECRET: WEBHOOK_SECRET,
    TELEGRAM_OWNER_CHAT_ID: OWNER_CHAT_ID,
    DB
  };
}

test("Telegram webhook rejects non-POST requests", async () => {
  const response = await worker.fetch(request(undefined, { method: "GET" }), {});
  assert.equal(response.status, 405);
  assert.equal((await response.json()).error, "METHOD_NOT_ALLOWED");
});

test("Telegram webhook reports missing configuration without touching the database", async () => {
  const DB = createDatabase();
  const response = await worker.fetch(request("{}"), { DB });
  assert.equal(response.status, 503);
  assert.equal((await response.json()).error, "TELEGRAM_NOT_CONFIGURED");
  assert.equal(DB.calls.length, 0);
});

test("Telegram webhook rejects an invalid secret before parsing or storing an update", async () => {
  const DB = createDatabase();
  const response = await worker.fetch(
    request("{", { secret: "wrong-secret" }),
    configuredEnv(DB)
  );
  assert.equal(response.status, 401);
  assert.equal((await response.json()).error, "UNAUTHORIZED");
  assert.equal(DB.calls.length, 0);
});

test("Telegram webhook ignores group chats and non-owner private chats", async () => {
  for (const chat of [
    { id: Number(OWNER_CHAT_ID), type: "group" },
    { id: "987654321", type: "private" }
  ]) {
    const DB = createDatabase();
    const response = await worker.fetch(
      request(JSON.stringify({
        update_id: 101,
        message: { chat, text: "/help" }
      })),
      configuredEnv(DB)
    );
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true, ignored: true });
    assert.equal(DB.calls.length, 0);
  }
});

test("Telegram webhook ignores duplicate update IDs", async () => {
  const DB = createDatabase({ duplicate: true });
  const response = await worker.fetch(
    request(JSON.stringify({
      update_id: 202,
      message: {
        chat: { id: Number(OWNER_CHAT_ID), type: "private" },
        text: "/help"
      }
    })),
    configuredEnv(DB)
  );
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, duplicate: true });
  assert.equal(DB.calls.filter(call => call.sql.startsWith("INSERT OR IGNORE")).length, 1);
});

test("owner help command sends a reply only to the configured private chat", async () => {
  const DB = createDatabase();
  const originalFetch = globalThis.fetch;
  const sent = [];
  globalThis.fetch = async (url, init) => {
    sent.push({ url: String(url), body: JSON.parse(init.body) });
    return Response.json({ ok: true, result: { message_id: 1 } });
  };

  try {
    const response = await worker.fetch(
      request(JSON.stringify({
        update_id: 303,
        message: {
          chat: { id: Number(OWNER_CHAT_ID), type: "private" },
          text: "/help"
        }
      })),
      configuredEnv(DB)
    );
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
    assert.equal(sent.length, 1);
    assert.equal(sent[0].url, "https://api.telegram.org/bot" + BOT_TOKEN + "/sendMessage");
    assert.equal(sent[0].body.chat_id, Number(OWNER_CHAT_ID));
    assert.match(sent[0].body.text, /BEKIUZ AI Manager/);
    assert.equal(DB.calls.filter(call => call.sql.startsWith("INSERT OR IGNORE")).length, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("free-text planning fails before consuming the update when AI is unavailable", async () => {
  const DB = createDatabase();
  const response = await worker.fetch(request(JSON.stringify({
    update_id: 405,
    message: { chat: { id: Number(OWNER_CHAT_ID), type: "private" }, text: "Loyihani tahlil qil" }
  })), configuredEnv(DB));
  assert.equal(response.status, 503);
  assert.equal((await response.json()).error, "AI_NOT_CONFIGURED");
  assert.equal(DB.calls.length, 0);
});

test("Telegram webhook rejects malformed JSON without storing an update", async () => {
  const DB = createDatabase();
  const response = await worker.fetch(request("{not-json"), configuredEnv(DB));
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error, "INVALID_UPDATE");
  assert.equal(DB.calls.length, 0);
});
