import { ViewportScroller } from '@angular/common';
import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withNoIncrementalHydration } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(
            routes,
            withComponentInputBinding(),
            withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
        ),
        // incremental hydration needs inline scripts, which the CSP forbids
        provideClientHydration(withNoIncrementalHydration()),
        // The router's anchor scrolling ignores CSS scroll-padding, so leave room for the sticky header here
        provideAppInitializer(() => inject(ViewportScroller).setOffset([0, 96])),
    ],
};
