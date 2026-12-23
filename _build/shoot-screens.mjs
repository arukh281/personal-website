// Captures the first screen of each work site for the Design mosaic tiles.
// Run: node _build/shoot-screens.mjs [slug...]   (uses installed Chrome)
import { chromium } from "playwright";
const SITES = {
  ayati: "https://ayatigroup.com",
  shilpang: "https://shilpang.com",
  tourwithme: "https://tourwithme-preview.vercel.app/",
  bbre: "https://bbreindia.com/homepage",
  foundation: "https://foundationinc.in/website/",
  rangos: "https://rangosbakes.com",
  milkbar: "https://milkbar1965.com",
  mittal: "https://mittaladvisory.in/",
  fidelity: "https://fidelityhs.com/",
  fidnova: "https://fidnova.com",
  bloqcube: "https://bloqcube.com/",
  arden: "https://arden-kaul-demo.vercel.app",
  gullak: "https://gareebkigullak.org",
  fidelity: "https://fidelity-homepage-preview.vercel.app",
};
const only = process.argv.slice(2);
const wait = Number(process.env.WAIT || 4000);
const browser = await chromium.launch({ channel: "chrome" });
for (const [slug, url] of Object.entries(SITES)) {
  if (only.length && !only.includes(slug)) continue;
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  try {
    await page.goto(url, { waitUntil: "load", timeout: 45000 });
    await page.waitForTimeout(1500);
    for (const label of [/^i agree$/i, /^agree$/i, /^accept( all)?$/i, /^got it$/i, /^skip$/i]) {
      const b = page.getByRole("button", { name: label }).first();
      if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); break; }
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(wait);
    await page.screenshot({ path: `public/screens/${slug}.jpg`, type: "jpeg", quality: 82 });
    console.log("ok", slug);
  } catch (e) { console.log("FAIL", slug, e.message.split("\n")[0]); }
  await page.close();
}
await browser.close();
