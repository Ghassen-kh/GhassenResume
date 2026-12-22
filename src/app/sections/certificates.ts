import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { Certificate, certificates, community } from '../data/profile';
import { Icon } from '../ui/icon';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-certificates',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, Reveal],
  template: `
    <section class="section container" id="certificates" aria-labelledby="cert-title">
      <header class="section-head" appReveal>
        <p class="eyebrow">05 · Certificates & community</p>
        <h2 id="cert-title">Always learning, never solo.</h2>
      </header>

      <ul class="certs">
        @for (cert of certs; track cert.title; let i = $index) {
          <li [appReveal]="(i % 3) * 60">
            <button type="button" class="card cert" (click)="open(cert)" [disabled]="!cert.image">
              <span class="cert-icon"><app-icon name="award" /></span>
              <span class="cert-text">
                <strong>{{ cert.title }}</strong>
                <span>{{ cert.issuer }} · <span class="mono">{{ cert.year }}</span></span>
              </span>
              @if (cert.image) {
                <span class="cert-view"><app-icon name="expand" /><span class="sr-only">View certificate</span></span>
              }
            </button>
          </li>
        }
      </ul>

      <div class="community" appReveal>
        <p class="community-title">Student life at INSAT</p>
        <ul>
          @for (c of clubs; track c.name) {
            <li>
              <img [src]="c.logo" [alt]="c.name + ' logo'" />
              <span>
                <strong>{{ c.name }}</strong>
                <em>{{ c.description }}</em>
              </span>
            </li>
          }
        </ul>
      </div>
    </section>

    <dialog #dialog class="viewer" (click)="onBackdrop($event)" (close)="selected.set(null)" aria-labelledby="viewer-title">
      @if (selected(); as cert) {
        <header>
          <div>
            <h3 id="viewer-title">{{ cert.title }}</h3>
            <p>{{ cert.issuer }} · {{ cert.year }}</p>
          </div>
          <button type="button" class="icon-btn" (click)="dialog.close()" aria-label="Close">
            <app-icon name="x" />
          </button>
        </header>
        <img [src]="cert.image" [alt]="'Certificate: ' + cert.title" />
      }
    </dialog>
  `,
  styles: `
    .certs {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr));
      gap: 0.75rem;
    }

    .cert {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem 1.1rem;
      text-align: left;
      font: inherit;
      color: inherit;
      cursor: pointer;
      transition: border-color 0.25s, transform 0.25s var(--ease);

      &:hover:not(:disabled) { border-color: color-mix(in oklab, var(--accent) 50%, var(--border)); transform: translateY(-2px); }
      &:hover .cert-view { opacity: 1; }
      &:disabled { cursor: default; }
    }

    .cert-icon {
      display: inline-grid;
      place-items: center;
      flex: none;
      width: 2.4rem;
      height: 2.4rem;
      border-radius: 0.7rem;
      background: color-mix(in oklab, var(--amber) 14%, transparent);
      color: var(--amber);
    }

    .cert-text {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
      min-width: 0;

      strong { font-weight: 550; font-size: 0.95rem; line-height: 1.35; }
      > span { color: var(--muted); font-size: 0.82rem; }
    }

    .mono { font-family: var(--font-mono); }

    .cert-view { margin-left: auto; color: var(--muted); opacity: 0.4; transition: opacity 0.2s; }

    .community {
      margin-top: 3rem;
      padding-top: 2rem;
      border-top: 1px solid var(--border);

      ul {
        list-style: none;
        padding: 0;
        margin: 0;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 1rem;
      }

      li { display: flex; align-items: center; gap: 0.85rem; }

      img {
        width: 3.25rem;
        height: 3.25rem;
        object-fit: contain;
        border-radius: 0.8rem;
        background: #fff;
        padding: 0.3rem;
        border: 1px solid var(--border);
        flex: none;
      }

      strong { display: block; font-size: 0.92rem; }
      em { font-style: normal; color: var(--muted); font-size: 0.82rem; }
    }

    .community-title {
      font-family: var(--font-mono);
      font-size: 0.78rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--muted);
      margin: 0 0 1.25rem;
    }

    .viewer {
      width: min(92vw, 760px);
      max-height: 92vh;
      padding: 0;
      border: 1px solid var(--border);
      border-radius: 1.25rem;
      background: var(--surface);
      color: var(--text);
      box-shadow: var(--shadow-lg);

      &::backdrop { background: rgb(0 0 0 / 0.6); backdrop-filter: blur(6px); }

      &[open] { animation: pop 0.25s var(--ease); }

      header {
        display: flex;
        justify-content: space-between;
        align-items: start;
        gap: 1rem;
        padding: 1.1rem 1.25rem;
        border-bottom: 1px solid var(--border);
      }

      h3 { margin: 0 0 0.2rem; font-size: 1.05rem; }
      p { margin: 0; color: var(--muted); font-size: 0.88rem; }

      img {
        display: block;
        width: 100%;
        max-height: calc(92vh - 6rem);
        object-fit: contain;
        background: var(--surface-2);
      }
    }

    @keyframes pop { from { opacity: 0; transform: scale(0.97) translateY(6px); } }

    @media (max-width: 900px) {
      .community ul { grid-template-columns: 1fr 1fr; }
    }

    @media (max-width: 520px) {
      .community ul { grid-template-columns: 1fr; }
    }
  `,
})
export class Certificates {
  protected readonly certs = certificates;
  protected readonly clubs = community;
  protected readonly selected = signal<Certificate | null>(null);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected open(cert: Certificate): void {
    this.selected.set(cert);
    this.dialog().nativeElement.showModal();
  }

  /** Clicking the dimmed backdrop (the dialog element itself) closes it. */
  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.dialog().nativeElement.close();
  }
}
