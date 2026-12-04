import { LucideProvider } from "@lucide/solid";
import type { Element } from "solid-js";

export const withLucideProvider = (story: () => Element): Element => (
  <LucideProvider size={16}>{story()}</LucideProvider>
);
