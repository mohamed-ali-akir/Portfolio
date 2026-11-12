// Lance Chromium via Playwright. CHROMIUM_PATH permet d'utiliser un navigateur déjà installé.
import { chromium } from "playwright";
export const lancer = () =>
  chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
