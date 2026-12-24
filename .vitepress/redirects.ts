import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import type { SiteConfig } from "vitepress";

const MOVED: Record<string, string> = {
  "/advanced/game-streaming/amd": "/servers/gpu-nodes/amd",
  "/advanced/game-streaming/intel": "/servers/gpu-nodes/intel",
  "/advanced/game-streaming/nvidia": "/servers/gpu-nodes/nvidia",
  "/common-issues/google-tag-manager": "/install/cloudflare/google-tag-manager",
  "/common-issues/invalid-ssl": "/install/cloudflare/dns-and-ssl",
  "/install/nginx": "/install/ports",
  "/install/tailscale": "/servers/game-server-nodes/tailscale",
  "/install/updating": "/updating",
  "/servers/game-server-nodes/install":
    "/servers/game-server-nodes/panel-upgrade",
  "/servers/plugin-configuration":
    "/servers/dedicated-servers/plugin-configuration",
};

// GitHub Pages has no redirects of its own; Google follows an immediate refresh
// as one.
export async function writeRedirects({ outDir, pages }: SiteConfig) {
  for (const [from, to] of Object.entries(MOVED)) {
    if (!pages.includes(`${to.slice(1)}.md`)) {
      throw new Error(`${from} redirects to ${to}, which does not exist`);
    }
    const file = join(outDir, `${from}.html`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(
      file,
      `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Moved</title>
    <link rel="canonical" href="https://docs.5stack.gg${to}" />
    <meta http-equiv="refresh" content="0; url=${to}" />
  </head>
  <body><a href="${to}">This page has moved.</a></body>
</html>
`,
      { flag: "wx" },
    );
  }
}
