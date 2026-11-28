import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const baseURL = 'http://127.0.0.1:9000';
const outputDir = path.resolve('output');
const deadline = Date.now() + 20 * 60 * 1000;

function findMp4Files(dir) {
  if (!fs.existsSync(dir)) return [];
  const found = [];
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...findMp4Files(full));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.mp4')) found.push(full);
  }
  return found;
}

async function waitForEditor(page) {
  for (let i = 0; i < 90; i++) {
    try {
      const response = await page.request.get(baseURL);
      if (response.ok()) return;
    } catch {}
    await page.waitForTimeout(2000);
  }
  throw new Error('Motion Canvas did not start. Check the server log.');
}

const browser = await chromium.launch({headless: true});
const page = await browser.newPage({viewport: {width: 1600, height: 1000}});
page.setDefaultTimeout(15000);

try {
  await waitForEditor(page);
  await page.goto(baseURL, {waitUntil: 'domcontentloaded'});
  await page.waitForTimeout(12000);

  // Motion Canvas exposes the render action in its editor UI.
  // Try the accessible button label first, then visible text as a fallback.
  let renderButton = page.getByRole('button', {name: /^render$/i}).last();

  if (await renderButton.count() === 0) {
    renderButton = page.locator('button').filter({hasText: /^render$/i}).last();
  }

  if (await renderButton.count() === 0) {
    // Some layouts keep rendering controls inside the Video Settings panel.
    const settings = page.getByText(/video settings/i).first();
    if (await settings.count()) {
      await settings.click();
      await page.waitForTimeout(1500);
    }
    renderButton = page.getByRole('button', {name: /render/i}).last();
  }

  if (await renderButton.count() === 0) {
    await page.screenshot({path: 'motion-canvas-error.png', fullPage: true});
    const labels = await page.locator('button').allTextContents();
    throw new Error(`Could not locate the Render control. Visible buttons: ${labels.join(' | ')}`);
  }

  await renderButton.click();
  console.log('Clicked the Motion Canvas Render control. Waiting for MP4 output...');

  while (Date.now() < deadline) {
    const files = findMp4Files(outputDir);
    const complete = files.filter(file => {
      try { return fs.statSync(file).size > 100_000; } catch { return false; }
    });
    if (complete.length) {
      console.log(`MP4 ready: ${complete.map(file => `${file} (${fs.statSync(file).size} bytes)`).join(', ')}`);
      process.exitCode = 0;
      break;
    }
    await page.waitForTimeout(5000);
  }

  const files = findMp4Files(outputDir);
  if (!files.some(file => {
    try { return fs.statSync(file).size > 100_000; } catch { return false; }
  })) {
    await page.screenshot({path: 'motion-canvas-error.png', fullPage: true});
    throw new Error('Timed out waiting for an MP4. The editor may require a different render-control interaction.');
  }
} catch (error) {
  console.error(error);
  try { await page.screenshot({path: 'motion-canvas-error.png', fullPage: true}); } catch {}
  process.exitCode = 1;
} finally {
  await browser.close();
}
