import { createSSRApp, createApp as createSPAApp, reactive } from "vue";
import App from "./App.vue";
import {
  RouterInjectionKey,
} from "./injection";

const createRouter = () => {
  let route = reactive({ path: import.meta.env.SSR ? "/" : location.pathname });
  function go(path: string) {
    route.path = path;
  }
  return {
    route,
    go,
  };
};

export function createApp() {
  const router = createRouter();
  const app = (import.meta.env.DEV ? createSPAApp(App) : createSSRApp(App))
    .provide(RouterInjectionKey, router);
  return {
    app,
    router,
  };
}
