import { Component, computed, ElementRef, input, signal, viewChild } from '@angular/core';

import { Translations } from '../i18n/translations';

@Component({
    selector: 'app-gallery',
    templateUrl: './gallery.html',
    styleUrl: './gallery.css',
})
export class Gallery {
    readonly labels = input.required<Translations['gallery']>();

    protected readonly index = signal<number | null>(null);
    protected readonly current = computed(() => {
        const index = this.index();
        return index === null ? null : this.labels().photos[index];
    });

    private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

    protected open(index: number): void {
        this.index.set(index);
        this.dialog().nativeElement.showModal();
    }

    protected close(): void {
        this.dialog().nativeElement.close();
    }

    protected step(delta: number): void {
        const count = this.labels().photos.length;
        this.index.update((index) => (index === null ? null : (index + delta + count) % count));
    }

    protected onClosed(): void {
        this.index.set(null);
    }

    /** A click targeting the dialog element itself means the backdrop or its padding was clicked. */
    protected onDialogClick(event: MouseEvent): void {
        if (event.target === this.dialog().nativeElement) this.close();
    }
}
