import { Component, input } from '@angular/core';

import { LINKS } from '../i18n/links';
import { Translations } from '../i18n/translations';

@Component({
    selector: 'app-site-footer',
    template: `
        <footer>
            <div class="container grid">
                <div>
                    <h2>{{ t().footer.title }}</h2>
                    <a [href]="'mailto:' + links.email">{{ links.email }}</a>
                </div>
                <div class="actions">
                    <a class="btn" [href]="links.facebook" target="_blank" rel="noopener">{{ t().footer.action }}</a>
                    <a [href]="links.youtube" target="_blank" rel="noopener">{{ t().follow }}</a>
                </div>
                <a class="author" [href]="links.author" target="_blank" rel="noopener">{{ t().footer.author }}</a>
            </div>
        </footer>
    `,
    styles: `
        footer {
            background: var(--ink);
            color: var(--linen);
            padding-block: 3rem 2rem;
        }
        a {
            color: var(--brass);
        }
        .btn {
            color: var(--linen);
        }
        .grid {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 2rem;
        }
        .actions {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.75rem;
        }
        .author {
            width: 100%;
            font-size: 0.8rem;
        }
    `,
})
export class SiteFooter {
    readonly t = input.required<Translations>();
    protected readonly links = LINKS;
}
