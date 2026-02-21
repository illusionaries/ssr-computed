import { build } from "vite";
import * as fs from "fs/promises";
import path from "path";

await build({
  build: {
    ssr: "src/entry-server.ts",
    outDir: "dist/server",
  },
});

const prerenderPath = "/pages/Lorem";

const manifest = JSON.parse(
  await fs.readFile("dist/client/.vite/ssr-manifest.json", "utf-8"),
);
const template = await fs.readFile("dist/client/index.html", "utf-8");

const serverEntry = path.join(
  import.meta.dirname,
  "../dist/server/entry-server.js",
);
const { render } = await import(serverEntry);
const { appHtml } = await render(prerenderPath);
console.log(appHtml);
