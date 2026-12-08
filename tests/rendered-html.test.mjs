import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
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

test("server-renders the HR acquisition site", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /第一版参数 \| HR 四足机器人系统/);
  assert.match(html, /把机器狗从一台设备，做成可交付的作业系统/);
  assert.match(html, /PLKD10\/20G/);
  assert.match(html, /SDK v1\.0\.7/);
  assert.match(html, /200 kg/);
  assert.match(html, /D15-1HQ/);
  assert.match(html, /WHY HR/);
  assert.match(html, /START A PROJECT/);
  assert.match(html, /guoning2876@gmail\.com/);
  assert.match(html, /guozheng072/);
  assert.match(html, /第一版参数/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
  assert.doesNotMatch(html, /UAV|drone|无人机|空地/i);
});

test("renders the privacy and legal route", async () => {
  const response = await render("/privacy");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /隐私与法律说明/);
  assert.match(html, /江苏宇融空间智能技术有限公司/);
});

test("removes the disposable starter preview", async () => {
  await assert.rejects(access(new URL("app/_sites-preview", templateRoot)));
  const packageJson = await readFile(new URL("package.json", templateRoot), "utf8");
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});
