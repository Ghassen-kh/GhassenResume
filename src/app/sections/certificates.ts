import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { Certificate, certificates } from '../data/profile';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-certificates',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal],
  template: `
    <section class="section wrap" id="certificates" aria-labelledby="cert-title">
      <header class="section-head" appReveal>
        <div>
          <span class="label">Certificates</span>
          <h2 class="title" id="cert-title">Always <em>learning</em></h2>
        </div>
      </header>

      <ul class="grid">
        @for (c of certs; track c.title; let i = $index) {
          <li [appReveal]="(i % 4) * 70">
            <button type="button" (click)="open(c)">
              <span class="thumb"><img [src]="c.image" alt="" loading="lazy" /></span>
              <span class="name">{{ c.title }}</span>
              <span class="meta">{{ c.issuer }} · {{ c.year }}</span>
            </button>
          </li>
        }
      </ul>
    </section>

    <dialog #dialog (click)="onBackdrop($event)" (close)="selected.set(null)" aria-labelledby="viewer-title">
      @if (selected(); as c) {
        <header>
          <div>
            <h3 id="viewer-title">{{ c.title }}</h3>
            <p>{{ c.issuer }} · {{ c.year }}</p>
          </div>
          <button type="button" class="close" (click)="dialog.close()" aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </header>
        <img [src]="c.image" [alt]="'Certificate: ' + c.title" />
      }
    </dialog>
  `,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem 1rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    button {
      all: unset;
      display: grid;
      gap: 0.2rem;
      width: 100%;
      cursor: zoom-in;
      border-radius: 1rem;

      &:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
      &:hover img { transform: scale(1.06); filter: none; }
      &:hover .thumb { box-shadow: var(--shadow-lg); transform: translateY(-3px); }
    }

    .thumb {
      display: block;
      aspect-ratio: 4 / 3;
      margin-bottom: 0.75rem;
      border-radius: 1rem;
      border: 1px solid var(--border);
      background: var(--surface-2);
      overflow: hidden;
      transition: box-shadow 0.5s var(--ease), transform 0.5s var(--ease);
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: grayscale(0.6);
      transition: transform 0.8s var(--ease), filter 0.5s;
    }

    .name { font-size: 0.92rem; font-weight: 500; line-height: 1.35; }
    .meta { font-size: 0.8rem; color: var(--muted); }

    dialog {
      width: min(92vw, 720px);
      max-height: 92vh;
      padding: 0;
      border: 1px solid var(--border);
      border-radius: 1.25rem;
      background: var(--surface);
      color: var(--text);
      box-shadow: var(--shadow-lg);

      &::backdrop { background: rgb(10 10 14 / 0.55); backdrop-filter: blur(8px); }
      &[open] { animation: open 0.45s var(--ease); }

      header { display: flex; justify-content: space-between; align-items: start; gap: 1rem; padding: 1rem 1.25rem; border-bottom: 1px solid var(--border); }
      h3 { margin: 0; font-size: 1rem; font-weight: 600; }
      p { margin: 0.15rem 0 0; font-size: 0.85rem; color: var(--muted); }
      > img { width: 100%; max-height: calc(92vh - 5rem); object-fit: contain; filter: none; background: var(--surface-2); }
    }

    .close {
      all: unset;
      display: grid;
      place-items: center;
      width: 2rem;
      height: 2rem;
      border-radius: 50%;
      border: 1px solid var(--border);
      cursor: pointer;
      transition: transform 0.3s var(--ease);

      svg { width: 1rem; height: 1rem; }
      &:hover { transform: rotate(90deg); }
    }

    @keyframes open { from { opacity: 0; transform: translateY(12px) scale(0.98); filter: blur(6px); } }

    @media (max-width: 860px) { .grid { grid-template-columns: repeat(2, 1fr); } }
  `,
})
export class Certificates {
  protected readonly certs = certificates;
  protected readonly selected = signal<Certificate | null>(null);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected open(c: Certificate): void {
    this.selected.set(c);
    this.dialog().nativeElement.showModal();
  }

  protected onBackdrop(e: MouseEvent): void {
    if (e.target === this.dialog().nativeElement) this.dialog().nativeElement.close();
  }
}
