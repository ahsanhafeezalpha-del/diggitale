const { spawn } = require("node:child_process");
const fs = require("node:fs/promises");
const net = require("node:net");
const path = require("node:path");

async function findAvailablePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      server.close(() => resolve(address.port));
    });
  });
}

async function waitForHomepage(url, child, options) {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    if (child.exitCode !== null) {
      throw new Error(`Next.js exited before serving the homepage (code ${child.exitCode})`);
    }

    try {
      const response = await fetch(url, options);
      if (response.ok) return response.text();
    } catch (error) {
      const code = error.cause?.code;
      if (code !== "ECONNREFUSED" && code !== "ECONNRESET") throw error;
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error("Timed out waiting for the production homepage");
}

function stripNextScripts(html) {
  return html
    .replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (tag, attributes) => {
      return /\btype=["']application\/ld\+json["']/i.test(attributes) ? tag : "";
    })
    .replace(/<link\b(?=[^>]*\brel=["']modulepreload["'])[^>]*>/gi, "")
    .replace(/<link\b(?=[^>]*\bas=["']script["'])[^>]*>/gi, "");
}

async function writeStaticPage(filePath, html) {
  html = stripNextScripts(html);
  if (/_next\/static\/chunks\//.test(html)) {
    throw new Error(`Generated ${filePath} still references JavaScript chunks`);
  }
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, html);
}

async function generateStaticHomepage() {
  const port = await findAvailablePort();
  const nextCli = require.resolve("next/dist/bin/next");
  const server = spawn(
    process.execPath,
    [nextCli, "start", "--hostname", "127.0.0.1", "--port", String(port)],
    { cwd: process.cwd(), stdio: "ignore" }
  );

  try {
    let html = await waitForHomepage(
      `http://127.0.0.1:${port}/`,
      server,
      { headers: { "x-static-home-generator": "1" } }
    );

    html = stripNextScripts(html);

    // Inline the single stylesheet so the landing page paints in one round trip
    // (no render-blocking external CSS request on the highest-traffic route).
    const cssLink = html.match(/<link\b[^>]*\brel=["']stylesheet["'][^>]*>/i);
    if (!cssLink) throw new Error("Generated homepage is missing its stylesheet");
    const cssHref = cssLink[0].match(/\bhref=["']([^"']+)["']/i)?.[1];
    if (!cssHref || !/^\/_next\/static\/css\/[^"']+\.css$/.test(cssHref)) {
      throw new Error("Unexpected stylesheet href: " + cssHref);
    }
    const cssFile = path.join(process.cwd(), ".next", cssHref.replace(/^\/_next\//, ""));
    const css = await fs.readFile(cssFile, "utf8");
    if (css.includes("</style")) throw new Error("Stylesheet contains a closing style tag");
    html = html.replace(cssLink[0], `<style>${css}</style>`);

    if (!html.includes("We build premium digital") || /_next\/static\/chunks\//.test(html)) {
      throw new Error("Generated homepage is missing its content or still references JavaScript chunks");
    }

    await fs.writeFile(path.join(process.cwd(), "public", "home.html"), html);
    console.log("Generated static homepage without Next.js hydration scripts.");

    // Services and case-study pages are fully server-rendered with no client
    // components. Strip Next.js hydration scripts in production to remove
    // ~125 KiB of JS (and 150+ ms TBT) from content-heavy routes.
    const bypass = { headers: { "x-static-home-generator": "1" } };
    const serviceSlugs = [
      "web-development",
      "mobile-app-development",
      "ui-ux-design",
      "seo",
      "social-media",
      "meta-google-ads",
      "voice-agents",
      "ai-automation",
    ];
    for (const slug of serviceSlugs) {
      const page = await waitForHomepage(`http://127.0.0.1:${port}/services/${slug}`, server, bypass);
      const out = path.join(process.cwd(), "public", "services", `${slug}.html`);
      await writeStaticPage(out, page);
    }
    console.log(`Generated ${serviceSlugs.length} static service pages without Next.js hydration scripts.`);

    const projectDir = path.join(process.cwd(), ".next", "server", "app", "projects");
    let projectSlugs = [];
    try {
      const entries = await fs.readdir(projectDir);
      projectSlugs = entries
        .filter((name) => name.endsWith(".html"))
        .map((name) => name.slice(0, -".html".length))
        .sort();
    } catch {
      projectSlugs = [];
    }
    for (const slug of projectSlugs) {
      const page = await waitForHomepage(`http://127.0.0.1:${port}/projects/${slug}`, server, bypass);
      const out = path.join(process.cwd(), "public", "projects", `${slug}.html`);
      await writeStaticPage(out, page);
    }
    console.log(`Generated ${projectSlugs.length} static case-study pages without Next.js hydration scripts.`);
  } finally {
    server.kill();
  }
}

generateStaticHomepage().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
