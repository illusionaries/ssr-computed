import type { InjectionKey, Reactive } from "vue";

export type Router = {
  route: Reactive<{ path: string }>;
  go(path: string): void;
};

export const RouterInjectionKey = Symbol("router") as InjectionKey<Router>;