import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { LINKS, SITE_URL } from '../i18n/links';
import { Lang } from '../i18n/translations';
import { HomePage } from './home-page';

async function render(lang: Lang) {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(HomePage);
    fixture.componentRef.setInput('lang', lang);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
}

describe('HomePage', () => {
    it.each([
        ['pl', 'Kram Tomka', '/'],
        ['en', "Tomek's Stall", '/en'],
    ] as const)('renders %s content and metadata', async (lang, heading, path) => {
        const page = await render(lang);

        expect(page.querySelector('h1')?.textContent).toBe(heading);
        expect(document.documentElement.lang).toBe(lang);
        expect(document.title).toContain(heading);
        expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(SITE_URL + path);
        expect(document.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    });

    it('describes both language versions and the stall to search engines', async () => {
        await render('en');

        const alternates = [...document.head.querySelectorAll('link[rel="alternate"]')].map((link) => [
            link.getAttribute('hreflang'),
            link.getAttribute('href'),
        ]);
        expect(alternates).toEqual([
            ['pl', `${SITE_URL}/`],
            ['en', `${SITE_URL}/en`],
            ['x-default', `${SITE_URL}/`],
        ]);

        const data = document.head.querySelectorAll('script[type="application/ld+json"]');
        expect(data).toHaveLength(1);
        expect(JSON.parse(data[0].textContent!).sameAs).toEqual([LINKS.facebook, LINKS.youtube]);
    });

    it('has the sections the navigation points to', async () => {
        const page = await render('pl');

        for (const id of ['about', 'work', 'gallery', 'main']) {
            expect(page.querySelector(`#${id}`), id).not.toBeNull();
        }
    });

    it('links to the other language', async () => {
        const page = await render('pl');

        expect(page.querySelector('a.lang')?.getAttribute('href')).toBe('/en');
    });

    it('opens external links safely', async () => {
        const page = await render('pl');
        const external = [...page.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')];

        expect(external.map((a) => a.getAttribute('href'))).toContain(LINKS.facebook);
        expect(external.every((a) => a.rel.includes('noopener'))).toBe(true);
    });
});
