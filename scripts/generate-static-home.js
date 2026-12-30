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

    html = html
      .replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (tag, attributes) => {
        return /\btype=["']application\/ld\+json["']/i.test(attributes) ? tag : "";
      })
      .replace(/<link\b(?=[^>]*\brel=["']modulepreload["'])[^>]*>/gi, "")
      .replace(/<link\b(?=[^>]*\bas=["']script["'])[^>]*>/gi, "");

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
  } finally {
    server.kill();
  }
}

generateStaticHomepage().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
