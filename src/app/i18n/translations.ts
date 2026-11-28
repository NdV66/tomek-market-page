export type Lang = 'pl' | 'en';

export interface Photo {
    file: number;
    title: string;
}

export interface Translations {
    meta: { title: string; description: string };
    nav: { label: string; about: string; work: string; gallery: string; contact: string; skip: string };
    langSwitch: { label: string; short: string; path: string };
    contact: string;
    follow: string;
    hero: { title: string; subtitle: string };
    crafts: { title: string; img: string }[];
    about: { title: string; description: string; preSummary: string; summary: string };
    together: { title: string; description: string; summary: string; imgDescription: string };
    work: { title: string; description: string; steps: string[]; summary: string };
    gallery: {
        title: string;
        description: string;
        action: string;
        open: string;
        close: string;
        prev: string;
        next: string;
        photos: Photo[];
    };
    seeYou: string;
    footer: { title: string; action: string; author: string };
}
