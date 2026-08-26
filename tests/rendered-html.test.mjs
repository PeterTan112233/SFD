import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the Structured Finance AI experience shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Agentic AI for Structured Finance<\/title>/i);
  assert.match(html, /structured-finance-ai-experience\.html/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/i);
});

test("offline presentation contains the complete seven-stage workflow", async () => {
  const [entrance, workflow, manifestText] = await Promise.all([
    readFile(new URL("../outputs/structured-finance-ai-experience.html", import.meta.url), "utf8"),
    readFile(new URL("../outputs/structured-finance-agentic-flow.html", import.meta.url), "utf8"),
    readFile(new URL("../outputs/export-manifest.json", import.meta.url), "utf8"),
  ]);

  const manifest = JSON.parse(manifestText);
  assert.match(entrance, /AI Integration for Structured Finance\./);
  assert.match(entrance, /structured-finance-agentic-flow\.html/);
  assert.match(workflow, /Pool Selection/);
  assert.match(workflow, /04 · LLM model layer/);
  assert.match(workflow, /data-goto="7"/);
  assert.match(workflow, /data:image\/png;base64,/);
  assert.equal(manifest.revision, 14);
});
