import fs from 'node:fs';
import { chromium } from 'playwright';

export async function launchBrowser() {
  const configured = process.env.ENIAC_CHROMIUM_EXECUTABLE;
  const installed = chromium.executablePath();
  const existing = '/home/rrdls/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome';
  const executablePath = configured ?? (fs.existsSync(installed) ? installed : fs.existsSync(existing) ? existing : undefined);
  return chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
}
