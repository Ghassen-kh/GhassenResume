import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { Certificate, certificates } from '../data/profile';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-certificates',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal],
  template: `
    <section class="section" id="certificates" aria-labelledby="cert-title">
      <h2 class="section-title wrap" id="cert-title" appReveal><span>03</span>Certificates</h2>

      <div class="strip" appReveal>
        <div class="belt">
          @for (copy of [0, 1]; track copy) {
            <ul [attr.aria-hidden]="copy === 1">
              @for (c of certs; track c.title) {
                <li>
                  <button type="button" (click)="open(c)" [attr.tabindex]="copy === 1 ? -1 : null">
                    <img [src]="c.image" alt="" loading="lazy" />
                    <span class="meta"><strong>{{ c.title }}</strong><em>{{ c.issuer }} · {{ c.year }}</em></span>
                  </button>
                </li>
              }
            </ul>
          }
        </div>
      </div>
    </section>

    <dialog #dialog (click)="onBackdrop($event)" (close)="selected.set(null)" aria-labelledby="viewer-title">
      @if (selected(); as c) {
        <header>
          <h3 id="viewer-title">{{ c.title }} <em>{{ c.issuer }} · {{ c.year }}</em></h3>
          <button type="button" (click)="dialog.close()" aria-label="Close">✕</button>
        </header>
        <img [src]="c.image" [alt]="'Certificate: ' + c.title" />
      }
    </dialog>
  `,
  styles: `
    .strip {
      overflow: hidden;
      mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
    }

    .belt {
      display: flex;
      width: max-content;
      animation: belt 60s linear infinite;
      &:hover, &:focus-within { animation-play-state: paused; }
    }

    @keyframes belt { to { transform: translateX(-50%); } }

    ul { display: flex; gap: 1.25rem; padding: 1rem 1.25rem 1rem 0; margin: 0; list-style: none; }

    button {
      position: relative;
      display: block;
      width: 15rem;
      height: 19rem;
      padding: 0;
      border: 1px solid var(--border);
      border-radius: 1.25rem;
      overflow: hidden;
      background: var(--surface-2);
      cursor: zoom-in;
      color: inherit;
      font: inherit;
      text-align: left;
      transition: transform 0.45s var(--ease), border-color 0.3s;

      &:hover, &:focus-visible { transform: translateY(-10px) rotate(-2deg); border-color: var(--lime); }
      &:hover img { transform: scale(1.06); filter: none; }
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: grayscale(0.7) brightness(0.8);
      transition: transform 0.6s var(--ease), filter 0.4s;
    }

    .meta {
      position: absolute;
      inset: auto 0 0;
      display: grid;
      padding: 2.5rem 1rem 1rem;
      background: linear-gradient(transparent, rgb(0 0 0 / 0.85));
      color: #fff;

      strong { font-size: 0.95rem; line-height: 1.25; }
      em { font-style: normal; font-family: var(--font-mono); font-size: 0.72rem; opacity: 0.7; margin-top: 0.25rem; }
    }

    dialog {
      width: min(92vw, 720px);
      max-height: 92vh;
      padding: 0;
      border: 1px solid var(--border);
      border-radius: 1.25rem;
      background: var(--surface);
      color: var(--text);

      &::backdrop { background: rgb(0 0 0 / 0.75); backdrop-filter: blur(8px); }
      &[open] { animation: zoom 0.35s var(--ease); }

      header { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 1rem 1.25rem; }
      h3 { margin: 0; font-size: 1rem; em { display: block; font-style: normal; font-weight: 400; color: var(--muted); font-size: 0.85rem; } }
      header button { width: 2.25rem; height: 2.25rem; border-radius: 50%; display: grid; place-items: center; cursor: pointer; }
      header button:hover { transform: rotate(90deg); }
      > img { display: block; width: 100%; max-height: calc(92vh - 5rem); object-fit: contain; filter: none; }
    }

    @keyframes zoom { from { opacity: 0; transform: scale(0.92); } }

    @media (prefers-reduced-motion: reduce) {
      .strip { overflow-x: auto; }
    }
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
