import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("../tools/set-site-url.mjs", import.meta.url));
const root = mkdtempSync(join(tmpdir(), "faxton-site-url-"));

try {
  for (const page of ["", "about", "billing", "contact", "features", "privacy"]) {
    const dir = page ? join(root, page) : root;
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), [
      '<!doctype html>',
      '<html><head>',
      '<link rel="canonical" href="./">',
      '<meta property="og:type" content="website">',
      '<meta property="og:image" content="../assets/share.png">',
      '</head><body></body></html>',
    ].join("\n"));
  }

  writeFileSync(join(root, "sitemap.xml"), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset>',
    ...["/", "/features/", "/contact/", "/about/", "/billing/", "/privacy/"].map(
      (path) => `<url><loc>https://example.com${path}</loc></url>`,
    ),
    '</urlset>',
  ].join("\n"));
  writeFileSync(join(root, "robots.txt"), "User-agent: *\nAllow: /\n");

  const run = () => execFileSync(process.execPath, [script, "https://faxtonrentals.com", root], { encoding: "utf8" });
  run();

  const sitemap = readFileSync(join(root, "sitemap.xml"), "utf8");
  for (const path of ["/", "/features/", "/contact/", "/about/", "/billing/", "/privacy/"]) {
    assert.ok(sitemap.includes(`<loc>https://faxtonrentals.com${path}</loc>`), `missing sitemap URL: ${path}`);
  }
  assert.equal((sitemap.match(/<loc>/g) ?? []).length, 6, "sitemap URL count should remain stable");

  const privacy = readFileSync(join(root, "privacy", "index.html"), "utf8");
  assert.ok(privacy.includes('<link rel="canonical" href="https://faxtonrentals.com/privacy/">'));
  const home = readFileSync(join(root, "index.html"), "utf8");
  assert.ok(home.includes('<link rel="canonical" href="https://faxtonrentals.com/">'));

  const robots = readFileSync(join(root, "robots.txt"), "utf8");
  assert.ok(robots.includes("Sitemap: https://faxtonrentals.com/sitemap.xml"));
  assert.equal((robots.match(/^Sitemap:/gm) ?? []).length, 1, "robots.txt should contain one sitemap directive");

  run();
  const sitemapAfterSecondRun = readFileSync(join(root, "sitemap.xml"), "utf8");
  assert.equal(sitemapAfterSecondRun, sitemap, "running the generator twice should be idempotent");

  console.log("Site URL generation tests passed.");
} finally {
  rmSync(root, { recursive: true, force: true });
}
