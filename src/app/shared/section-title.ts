import { Component, input } from '@angular/core';

@Component({
    selector: 'app-section-title',
    template: '<h2>{{ text() }}</h2>',
    styles: `
        h2 {
            font-size: clamp(1.8rem, 5vw, 2.6rem);
            padding-bottom: 0.75rem;
            margin-bottom: 1.5rem;
            border-bottom: 2px dashed var(--madder);
        }
    `,
})
export class SectionTitle {
    readonly text = input.required<string>();
}
