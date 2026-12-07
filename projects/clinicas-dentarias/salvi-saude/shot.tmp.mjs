import { chromium } from '@playwright/test';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
await p.goto('http://localhost:5173/');
await p.evaluate(() => document.getElementById('reviews')?.scrollIntoView());
for (let i = 0; i < 20; i++) { await p.mouse.wheel(0, 250); await p.waitForTimeout(100); }
await p.waitForTimeout(1200);
await p.locator('#reviews').screenshot({ path: 'C:/Users/hugof/AppData/Local/Temp/claude/s/139246265118/scratchpad/reviews.png' });
await b.close();
