import { expect, Page, test } from '@playwright/test';

async function collectProblems(page: Page) {
    const problems: string[] = [];
    page.on('pageerror', (error) => problems.push(error.message));
    page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));
    page.on('response', (response) => response.status() >= 400 && problems.push(response.url()));
    return problems;
}

for (const { path, lang, heading } of [
    { path: '/', lang: 'pl', heading: 'Kram Tomka' },
    { path: '/en', lang: 'en', heading: "Tomek's Stall" },
]) {
    test(`${path} is prerendered and loads without errors`, async ({ page, request }) => {
        const html = await (await request.get(path)).text();
        expect(html).toContain(`lang="${lang}"`);
        expect(html).toContain(heading);

        const problems = await collectProblems(page);
        await page.goto(path, { waitUntil: 'networkidle' });

        await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
        expect(problems).toEqual([]);
    });

    test(`${path} does not scroll sideways`, async ({ page }) => {
        await page.goto(path);

        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow).toBeLessThanOrEqual(0);
    });
}

test('switches language', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'English version' }).click();
    await expect(page).toHaveURL('/en');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText("Tomek's Stall");

    await page.getByRole('link', { name: 'Polska wersja' }).click();
    await expect(page).toHaveURL('/');
});

test('navigation does not hide the section under the sticky header', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    await page.getByRole('navigation').getByRole('link', { name: 'Projekty' }).click();

    // measure only once the smooth scroll has stopped
    await page.waitForFunction(
        () => {
            const state = window as unknown as { lastY?: number };
            const stopped = window.scrollY > 0 && window.scrollY === state.lastY;
            state.lastY = window.scrollY;
            return stopped;
        },
        undefined,
        { polling: 250 },
    );

    const header = (await page.locator('app-site-header').boundingBox())!;
    const section = (await page.locator('#gallery').boundingBox())!;
    expect(section.y).toBeGreaterThanOrEqual(header.y + header.height - 1);
    await expect(page.getByRole('heading', { name: 'Namioty, biżuteria i stolarka historyczna' })).toBeInViewport();
});

test('gallery opens, moves and closes with the keyboard', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const dialog = page.getByRole('dialog');

    await page.getByRole('button', { name: /pasek historyczny z klamrą/ }).click();
    await expect(dialog).toContainText('pasek historyczny z klamrą');

    await page.keyboard.press('ArrowRight');
    await expect(dialog).toContainText('typu sakson');

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
});

test('sends security headers', async ({ request }) => {
    const headers = (await request.get('/')).headers();

    expect(headers['content-security-policy']).toContain("default-src 'self'");
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['strict-transport-security']).toBeTruthy();
});

test('answers 404 for files that do not exist', async ({ request }) => {
    for (const path of ['/.env', '/.git/config', '/nope.js']) {
        expect((await request.get(path)).status(), path).toBe(404);
    }
});

test('is ready for search engines', async ({ page, request }) => {
    expect(await (await request.get('/robots.txt')).text()).toContain('/sitemap.xml');
    expect(await (await request.get('/sitemap.xml')).text()).toContain('<loc>https://kramtomka.irmo.pl/en</loc>');

    // in the prerendered HTML, and not duplicated by the browser
    const html = await (await request.get('/')).text();
    expect(html).toContain('hreflang="en"');
    expect(html).toContain('application/ld+json');

    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('link[hreflang]')).toHaveCount(3);
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
});

test('keeps the Search Console verification tag', async ({ request }) => {
    expect(await (await request.get('/')).text()).toContain('name="google-site-verification"');
});
