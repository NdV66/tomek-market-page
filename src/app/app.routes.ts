import { Routes } from '@angular/router';
import { HomePage } from './page/home-page';

export const routes: Routes = [
    { path: '', component: HomePage, data: { lang: 'pl' } },
    { path: 'en', component: HomePage, data: { lang: 'en' } },
    { path: '**', redirectTo: '' },
];
