import { ChangeDetectionStrategy, Component } from '@angular/core';
import { experience } from '../data/profile';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal],
  template: `
    <section class="wrap section" id="experience" aria-labelledby="exp-title">
      <h2 class="section-title" id="exp-title" appReveal><span>01</span>Experience</h2>

      <ol class="rows">
        @for (role of roles; track role.company; let i = $index) {
          <li class="row" [appReveal]="i * 90">
            <span class="period">{{ role.period }}</span>
            <div class="main">
              <h3>{{ role.company }}</h3>
              <p class="title">{{ role.title }}</p>
            </div>
            <ul class="points">
              @for (pt of role.points; track pt) { <li>{{ pt }}</li> }
            </ul>
          </li>
        }
      </ol>
    </section>
  `,
  styles: `
    .rows { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--border); }

    .row {
      position: relative;
      display: grid;
      grid-template-columns: 9rem 1fr 1.1fr;
      gap: 2rem;
      align-items: start;
      padding: 2.25rem 0;
      border-bottom: 1px solid var(--border);
      isolation: isolate;

      /* Lime wipe sweeps in on hover. */
      &::before {
        content: '';
        position: absolute;
        inset: 0 -1.5rem;
        z-index: -1;
        background: var(--lime);
        border-radius: 1rem;
        transform: scaleY(0);
        transform-origin: bottom;
        transition: transform 0.5s var(--ease);
      }

      &:hover::before { transform: scaleY(1); }
      &:hover, &:hover .title, &:hover .period, &:hover .points li { color: #0a0a0a; }
      &:hover .points li { border-color: rgb(0 0 0 / 0.2); }
      &:hover h3 { transform: translateX(0.5rem); }
    }

    .period {
      font-family: var(--font-mono);
      font-size: 0.85rem;
      color: var(--muted);
      padding-top: 0.6rem;
      transition: color 0.3s;
    }

    h3 {
      margin: 0 0 0.35rem;
      font-family: var(--font-display);
      font-size: clamp(1.9rem, 4vw, 3.2rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1;
      transition: transform 0.4s var(--ease);
    }

    .title { margin: 0; color: var(--muted); transition: color 0.3s; }

    .points {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      list-style: none;
      margin: 0;
      padding: 0.4rem 0 0;

      li {
        padding: 0.4rem 0.8rem;
        border-radius: 99px;
        border: 1px solid var(--border);
        font-size: 0.85rem;
        transition: color 0.3s, border-color 0.3s;
      }
    }

    @media (max-width: 860px) {
      .row { grid-template-columns: 1fr; gap: 0.75rem; }
      .period { padding-top: 0; }
    }
  `,
})
export class Experience {
  protected readonly roles = experience;
}
