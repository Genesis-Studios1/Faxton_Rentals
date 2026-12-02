import assert from "node:assert/strict";
import { test } from "node:test";

test("public URL configuration rejects executable and non-HTTPS origins", async () => {
  globalThis.window = {
    FAXTON_SITE: {
      SITE_URL: "javascript:alert(1)",
      APP_URL: "javascript:alert(1)",
    },
  };
  const unsafe = await import("../assets/js/config.js?unsafe-config-test");
  assert.equal(unsafe.CONFIG.SITE_URL, "");
  assert.equal(unsafe.CONFIG.APP_URL, "https://faxton-rentals.web.app/app");

  globalThis.window.FAXTON_SITE = {
    SITE_URL: "http://example.com",
    APP_URL: "http://example.com/app",
  };
  const insecure = await import("../assets/js/config.js?insecure-config-test");
  assert.equal(insecure.CONFIG.SITE_URL, "");
  assert.equal(insecure.CONFIG.APP_URL, "https://faxton-rentals.web.app/app");

  globalThis.window.FAXTON_SITE = {
    SITE_URL: "https://faxtonrentals.com",
    APP_URL: "https://faxton-rentals.web.app/app",
  };
  const valid = await import("../assets/js/config.js?valid-config-test");
  assert.equal(valid.CONFIG.SITE_URL, "https://faxtonrentals.com");
  assert.equal(valid.CONFIG.APP_URL, "https://faxton-rentals.web.app/app");
  delete globalThis.window;
});
