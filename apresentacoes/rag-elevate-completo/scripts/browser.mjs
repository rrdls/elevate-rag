import { chromium } from 'playwright';

export function launchBrowser() {
  return chromium.launch({ executablePath: process.env.RAG_ELEVATE_CHROMIUM_EXECUTABLE, headless: true });
}
