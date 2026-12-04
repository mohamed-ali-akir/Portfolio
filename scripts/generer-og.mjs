// Fabrique l'image de partage (Open Graph, 1200 × 630) : public/og.png. À relancer si le titre change.
import { lancer } from "./navigateur.mjs";
import { URL_PUBLIQUE } from "../site.config.mjs";
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  body{margin:0;width:1200px;height:630px;display:flex;flex-direction:column;justify-content:center;padding:0 90px;box-sizing:border-box;
  font-family:Inter,system-ui,sans-serif;background:#f8f7f4;color:#1c2326;border-top:18px solid #1a6670}
  p{margin:0} .s{color:#1a6670;font-weight:700;font-size:30px;letter-spacing:2px;text-transform:uppercase}
  h1{font-size:96px;margin:20px 0;letter-spacing:-2px} .d{font-size:36px;color:#4f5b60;max-width:950px;line-height:1.35}
  .u{position:absolute;bottom:50px;left:90px;font-size:28px;color:#1a6670;font-weight:600}</style></head><body>
  <p class="s">Portfolio · BTS SIO option SLAM</p><h1>Mohamed-Ali Akir</h1>
  <p class="d">Développeur full stack orienté IA et sécurité : projets, compétences du référentiel et veille technologique.</p>
  <p class="u">${URL_PUBLIQUE.replace("https://", "").replace(/\/$/, "")}</p></body></html>`;
const navigateur = await lancer();
const page = await navigateur.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.screenshot({ path: "public/og.png" });
await navigateur.close();
console.log("✓ public/og.png");
