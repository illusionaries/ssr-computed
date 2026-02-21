import { renderToString, type SSRContext } from "vue/server-renderer";
import { createApp } from "./app";

export async function render(path: string) {
  const ctx: SSRContext = {};
  const { app, router } = createApp();
  router.go(path);
  return renderToString(app, ctx).then((html) => {
    return {
      appHtml: html,
    };
  });
}
