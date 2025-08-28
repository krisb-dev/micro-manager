import { defineConfig } from "vitest/config";
import { resolve } from "path";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    setupFiles: ["./tests/setup.ts"],
    coverage: {
      reporter: ["text", "json", "html"],
      exclude: [
        "node_modules/",
        "tests/",
        "**/*.d.ts",
        "dist/",
        "build/",
        "coverage/",
        "**/*.config.*",
        "**/generated/**",
      ],
    },
    testTimeout: 10000,
    hookTimeout: 10000,
  },
  resolve: {
    alias: {
      "@micromanager/database": resolve(__dirname, "./packages/database/src"),
      "@micromanager/logger": resolve(__dirname, "./packages/logger/src"),
      "@micromanager/redis": resolve(__dirname, "./packages/redis/src"),
      "@micromanager/queue": resolve(__dirname, "./packages/queue/src"),
      "@micromanager/http-client": resolve(
        __dirname,
        "./packages/http-client/src"
      ),
    },
  },
});
