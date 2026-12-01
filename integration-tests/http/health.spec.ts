import path from "path";
import { medusaIntegrationTestRunner } from "@medusajs/test-utils";

jest.setTimeout(120 * 1000);

// Smoke test: the bare app boots with the plugin's build loaded.
// Add a spec per resource beside this one (see the @topo-js/medusa-plugin-brand specs).
medusaIntegrationTestRunner({
  cwd: path.join(__dirname, "../app"),
  env: {},
  testSuite: ({ api }) => {
    describe("Plugin", () => {
      it("boots the app with the plugin loaded", async () => {
        const response = await api.get("/health");

        expect(response.status).toBe(200);
      });
    });
  },
});
