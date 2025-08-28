import { beforeAll, afterAll, beforeEach, afterEach } from "vitest";
import { config } from "dotenv";

// Load test environment variables
config({ path: ".env.test" });

// Global test setup
beforeAll(async () => {
  console.log("🧪 Starting test suite...");
});

afterAll(async () => {
  console.log("✅ Test suite completed");
});

// Reset environment between tests
beforeEach(() => {
  // Reset any global state if needed
});

afterEach(() => {
  // Cleanup after each test
});
