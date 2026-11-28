import { DOCUMENT } from '@angular/common';
import { Component, computed, effect, inject, input } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

import { EN } from '../i18n/en';
import { LINKS, SITE_URL } from '../i18n/links';
import { PL } from '../i18n/pl';
import { Lang } from '../i18n/translations';
import { Gallery } from '../sections/gallery';
import { SiteFooter } from '../sections/site-footer';
import { SiteHeader } from '../sections/site-header';
import { SectionTitle } from '../shared/section-title';

@Component({
    selector: 'app-home-page',
    imports: [SiteHeader, SiteFooter, Gallery, SectionTitle],
    templateUrl: './home-page.html',
    styleUrl: './home-page.css',
})
export class HomePage {
    /** Comes from route data. */
    readonly lang = input<Lang>('pl');

    protected readonly t = computed(() => (this.lang() === 'en' ? EN : PL));
    protected readonly path = computed(() => (this.lang() === 'en' ? '/en' : '/'));
    protected readonly links = LINKS;

    constructor() {
        const title = inject(Title);
        const meta = inject(Meta);
        const document = inject(DOCUMENT);

        effect(() => {
            const { meta: seo } = this.t();
            const url = SITE_URL + this.path();

            document.documentElement.lang = this.lang();
            title.setTitle(seo.title);
            meta.updateTag({ name: 'description', content: seo.description });
            meta.updateTag({ property: 'og:type', content: 'website' });
            meta.updateTag({ property: 'og:title', content: seo.title });
            meta.updateTag({ property: 'og:description', content: seo.description });
            meta.updateTag({ property: 'og:url', content: url });
            meta.updateTag({ property: 'og:image', content: `${SITE_URL}/img/og.jpg` });

            // Server-rendered elements are reused in the browser, so look them up before creating
            const head = (selector: string, tag: string, attributes: Record<string, string>) => {
                const element =
                    document.head.querySelector(selector) ?? document.head.appendChild(document.createElement(tag));
                Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
                return element;
            };

            head('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });
            for (const [hreflang, path] of Object.entries({ pl: '/', en: '/en', 'x-default': '/' })) {
                head(`link[hreflang="${hreflang}"]`, 'link', { rel: 'alternate', hreflang, href: SITE_URL + path });
            }

            head('script[type="application/ld+json"]', 'script', { type: 'application/ld+json' }).textContent =
                JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'Organization',
                    name: 'Kram Tomka',
                    alternateName: "Tomek's Stall",
                    url: `${SITE_URL}/`,
                    logo: `${SITE_URL}/img/logo.webp`,
                    description: seo.description,
                    email: LINKS.email,
                    address: { '@type': 'PostalAddress', addressLocality: 'Zielona Góra', addressCountry: 'PL' },
                    areaServed: 'Worldwide',
                    sameAs: [LINKS.facebook, LINKS.youtube],
                });
        });
    }
}
