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

            let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
            if (!canonical) {
                canonical = document.head.appendChild(document.createElement('link'));
                canonical.rel = 'canonical';
            }
            canonical.setAttribute('href', url);
        });
    }
}
