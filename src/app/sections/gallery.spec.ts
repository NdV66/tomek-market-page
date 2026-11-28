import { TestBed } from '@angular/core/testing';

import { PL } from '../i18n/pl';
import { Gallery } from './gallery';

const photos = PL.gallery.photos;

describe('Gallery', () => {
    // jsdom does not implement the modal behaviour of <dialog>
    beforeAll(() => {
        HTMLDialogElement.prototype.showModal = function () {
            this.open = true;
        };
        HTMLDialogElement.prototype.close = function () {
            this.open = false;
            this.dispatchEvent(new Event('close'));
        };
    });

    async function setup() {
        const fixture = TestBed.createComponent(Gallery);
        fixture.componentRef.setInput('labels', PL.gallery);
        await fixture.whenStable();
        const root = fixture.nativeElement as HTMLElement;
        const dialog = root.querySelector('dialog')!;

        const click = async (selector: string, index = 0) => {
            root.querySelectorAll<HTMLElement>(selector)[index].click();
            await fixture.whenStable();
        };
        const press = async (key: string) => {
            dialog.dispatchEvent(new KeyboardEvent('keydown', { key }));
            await fixture.whenStable();
        };
        const caption = () => dialog.querySelector('figcaption')?.textContent;

        return { root, dialog, click, press, caption };
    }

    it('shows a lazy thumbnail for every photo', async () => {
        const { root } = await setup();
        const images = [...root.querySelectorAll('.tile img')];

        expect(images).toHaveLength(photos.length);
        expect(images.every((img) => img.getAttribute('loading') === 'lazy')).toBe(true);
        expect(images[0].getAttribute('src')).toBe('img/thumbs/1.webp');
    });

    it('opens the clicked photo', async () => {
        const { dialog, click, caption } = await setup();

        await click('.tile', 2);

        expect(dialog.open).toBe(true);
        expect(caption()).toBe(photos[2].title);
        expect(dialog.querySelector('img')?.getAttribute('src')).toBe('img/gallery/3.webp');
    });

    it('wraps around in both directions', async () => {
        const { click, caption } = await setup();

        await click('.tile', 0);
        await click('.prev');
        expect(caption()).toBe(photos.at(-1)!.title);

        await click('.next');
        expect(caption()).toBe(photos[0].title);
    });

    it('responds to arrow keys', async () => {
        const { click, press, caption } = await setup();

        await click('.tile', 0);
        await press('ArrowRight');
        expect(caption()).toBe(photos[1].title);

        await press('ArrowLeft');
        expect(caption()).toBe(photos[0].title);
    });

    it('clears the preview when closed', async () => {
        const { dialog, click, caption } = await setup();

        await click('.tile', 0);
        await click('.close');

        expect(dialog.open).toBe(false);
        expect(caption()).toBeUndefined();
    });

    it('closes on a backdrop click', async () => {
        const { dialog, click } = await setup();

        await click('.tile', 0);
        dialog.click();

        expect(dialog.open).toBe(false);
    });
});
