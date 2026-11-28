/// <reference types="node" />
import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { EN } from './en';
import { PL } from './pl';

const asset = (path: string) => existsSync(join(process.cwd(), 'public', path));

describe.each([
    ['pl', PL],
    ['en', EN],
])('%s translations', (_, t) => {
    it('has no empty texts', () => {
        const empty: string[] = [];
        const walk = (value: unknown, path: string) => {
            if (typeof value === 'string' && !value.trim()) empty.push(path);
            if (typeof value === 'object' && value) {
                Object.entries(value).forEach(([key, child]) => walk(child, `${path}.${key}`));
            }
        };

        walk(t, 't');

        expect(empty).toEqual([]);
    });

    it('only refers to images that exist', () => {
        const paths = [
            ...t.gallery.photos.flatMap((p) => [`img/gallery/${p.file}.webp`, `img/thumbs/${p.file}.webp`]),
            ...t.crafts.map((c) => `img/${c.img}.webp`),
        ];

        expect(paths.filter((path) => !asset(path))).toEqual([]);
    });
});

it('keeps both languages in step', () => {
    expect(EN.gallery.photos.map((p) => p.file)).toEqual(PL.gallery.photos.map((p) => p.file));
    expect(EN.work.steps).toHaveLength(PL.work.steps.length);
    expect(EN.crafts.map((c) => c.img)).toEqual(PL.crafts.map((c) => c.img));
});
