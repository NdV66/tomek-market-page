import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { LINKS } from '../i18n/links';
import { Translations } from '../i18n/translations';

@Component({
    selector: 'app-site-header',
    imports: [RouterLink],
    template: `
        <header>
            <div class="container bar">
                <a class="brand" [routerLink]="path()">{{ t().hero.title }}</a>
                <nav [attr.aria-label]="t().nav.label">
                    <a [routerLink]="path()" fragment="about">{{ t().nav.about }}</a>
                    <a [routerLink]="path()" fragment="work">{{ t().nav.work }}</a>
                    <a [routerLink]="path()" fragment="gallery">{{ t().nav.gallery }}</a>
                    <a [href]="links.facebook" target="_blank" rel="noopener">{{ t().nav.contact }}</a>
                </nav>
                <a class="lang" [routerLink]="t().langSwitch.path" [attr.aria-label]="t().langSwitch.label">
                    {{ t().langSwitch.short }}
                </a>
            </div>
        </header>
    `,
    styles: `
        :host {
            display: block;
            position: sticky;
            top: 0;
            z-index: 20;
        }
        header {
            background: var(--ink);
            color: var(--linen);
            border-bottom: 2px dashed var(--brass-dark);
        }
        .bar {
            display: flex;
            align-items: center;
            gap: 1.5rem;
            min-height: 4rem;
        }
        a {
            color: inherit;
            text-decoration: none;
        }
        a:hover {
            color: var(--brass);
        }
        .brand {
            font-family: var(--font-heading);
            font-size: 1.35rem;
            color: var(--brass);
            margin-right: auto;
        }
        nav {
            display: flex;
            gap: 1.5rem;
        }
        .lang {
            border: 1px solid currentColor;
            border-radius: var(--radius);
            padding: 0.15rem 0.6rem;
            font-size: 0.9rem;
        }
        @media (max-width: 700px) {
            .bar {
                flex-wrap: wrap;
                row-gap: 0;
                padding-block: 0.5rem;
            }
            nav {
                order: 3;
                width: 100%;
                justify-content: space-between;
                gap: 0.5rem;
                font-size: 0.9rem;
            }
        }
    `,
})
export class SiteHeader {
    readonly t = input.required<Translations>();
    readonly path = input.required<string>();
    protected readonly links = LINKS;
}
