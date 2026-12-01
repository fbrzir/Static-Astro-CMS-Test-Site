import { defineConfig } from "astro/config";
export default defineConfig({ site: "https://cms-test.invalid", trailingSlash: "always", build: { format: "directory" } });
