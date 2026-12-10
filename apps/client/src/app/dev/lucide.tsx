import { LucideProvider } from "@lucide/solid";
import { createJSXDecorator } from "storybook-solidjs-vite";

export const withLucideProvider = createJSXDecorator(Story => (
  <LucideProvider size={16}>
    <Story />
  </LucideProvider>
));
