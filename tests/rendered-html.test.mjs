import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the portfolio home page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Bhim Tamang \| AI Marketing Expert and Consultant<\/title>/i);
  assert.match(html, /Grow Your Business Smarter with AI-Powered Marketing/);
  assert.match(html, /mail@digitalbhim\.com/);
  assert.match(html, /Available for selected projects/);
  assert.match(html, /Sample testimonial placeholder/);
  assert.doesNotMatch(html, /lorem ipsum/i);
  assert.doesNotMatch(html, /codex-preview|Building your site|react-loading-skeleton/i);
});

test("keeps editable data and placeholder safeguards in source", async () => {
  const [dataFile, readme, apiRoute] = await Promise.all([
    readFile(new URL("../data/site.ts", import.meta.url), "utf8"),
    readFile(new URL("../README.md", import.meta.url), "utf8"),
    readFile(new URL("../app/api/contact/route.ts", import.meta.url), "utf8"),
  ]);

  assert.match(dataFile, /AI-Powered Lead Generation Strategy/);
  assert.match(dataFile, /Results placeholder/);
  assert.match(dataFile, /Sample testimonial placeholder/);
  assert.match(readme, /Replace them with verified client-approved information/);
  assert.match(apiRoute, /contactSchema\.safeParse/);
  assert.match(apiRoute, /RESEND_API_KEY/);
});

test("server-renders a project detail page", async () => {
  const response = await render("/projects/ai-powered-lead-generation-strategy");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /AI-Powered Lead Generation Strategy/);
  assert.match(html, /Client challenge/);
  assert.match(html, /Replace this placeholder with verified leads/);
});
