import { ChangeDetectionStrategy, Component } from '@angular/core';
import { work } from '../data/profile';
import { Icon } from '../ui/icon';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-work',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, Reveal],
  template: `
    <section class="section container" id="work" aria-labelledby="work-title">
      <header class="section-head" appReveal>
        <p class="eyebrow">03 · Selected work</p>
        <h2 id="work-title">Things I've designed, built and shipped.</h2>
      </header>

      <div class="bento">
        @for (item of items; track item.title; let i = $index) {
          <article class="card tile" [class]="'size-' + item.size + ' accent-' + item.accent" [appReveal]="i * 60">
            <div class="glow" aria-hidden="true"></div>
            <span class="tile-icon"><app-icon [name]="item.icon" /></span>
            <p class="kicker">{{ item.kicker }}</p>
            <h3>{{ item.title }}</h3>
            <p class="desc">{{ item.description }}</p>
            <ul class="tags" aria-label="Technologies">
              @for (tag of item.tags; track tag) {
                <li>{{ tag }}</li>
              }
            </ul>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    .bento {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-auto-rows: minmax(15rem, auto);
      gap: 1rem;
    }

    .size-wide { grid-column: span 2; }
    .size-tall { grid-row: span 2; }
    .size-full { grid-column: 1 / -1; }

    .tile {
      --tile: var(--accent);
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      padding: 1.75rem;
      isolation: isolate;
      transition: transform 0.35s var(--ease), border-color 0.35s;

      &:hover {
        transform: translateY(-3px);
        border-color: color-mix(in oklab, var(--tile) 45%, var(--border));
        .glow { opacity: 0.55; }
      }
    }

    .accent-violet { --tile: var(--accent); }
    .accent-teal { --tile: var(--accent-2); }
    .accent-amber { --tile: var(--amber); }
    .accent-rose { --tile: var(--accent-3); }
    .accent-sky { --tile: var(--sky); }

    .glow {
      position: absolute;
      inset: auto -20% -45% auto;
      width: 70%;
      aspect-ratio: 1;
      z-index: -1;
      background: radial-gradient(closest-side, color-mix(in oklab, var(--tile) 60%, transparent), transparent);
      opacity: 0.3;
      filter: blur(20px);
      transition: opacity 0.4s;
    }

    .tile-icon {
      --icon-size: 1.35rem;
      display: inline-grid;
      place-items: center;
      width: 2.75rem;
      height: 2.75rem;
      border-radius: 0.8rem;
      color: var(--tile);
      background: color-mix(in oklab, var(--tile) 14%, transparent);
      border: 1px solid color-mix(in oklab, var(--tile) 30%, transparent);
      margin-bottom: auto;
    }

    .kicker {
      margin: 2rem 0 0.4rem;
      font-family: var(--font-mono);
      font-size: 0.78rem;
      color: var(--tile);
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }

    h3 { margin: 0 0 0.6rem; font-size: 1.3rem; letter-spacing: -0.02em; text-wrap: balance; }

    .size-wide h3, .size-full h3 { font-size: 1.6rem; }

    .desc { margin: 0 0 1.25rem; color: var(--muted); max-width: 38rem; }

    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      list-style: none;
      margin: 0;
      padding: 0;

      li {
        font-size: 0.75rem;
        font-family: var(--font-mono);
        padding: 0.25rem 0.6rem;
        border-radius: 999px;
        border: 1px solid var(--border);
        color: var(--muted);
      }
    }

    @media (max-width: 900px) {
      .bento { grid-template-columns: 1fr 1fr; }
      .size-wide, .size-full { grid-column: 1 / -1; }
      .size-tall { grid-row: auto; }
    }

    @media (max-width: 600px) {
      .bento { grid-template-columns: 1fr; grid-auto-rows: auto; }
    }
  `,
})
export class Work {
  protected readonly items = work;
}
