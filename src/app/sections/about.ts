import { ChangeDetectionStrategy, Component } from '@angular/core';
import { languages, profile, stack } from '../data/profile';
import { CountUp } from '../ui/motion';
import { Reveal } from '../ui/reveal';

const STATEMENT =
  'I build enterprise Angular & Spring Boot products, the design systems behind them, and the AI tooling that ships them faster.';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CountUp, Reveal],
  template: `
    <div class="marquee" aria-label="Tech stack">
      @for (row of [0, 1]; track row) {
        <div class="track" [class.reverse]="row === 1" [attr.aria-hidden]="row === 1">
          @for (copy of [0, 1]; track copy) {
            <ul [attr.aria-hidden]="copy === 1 || row === 1">
              @for (s of row === 0 ? stack : reversed; track s) {
                <li>{{ s }}<span aria-hidden="true">✦</span></li>
              }
            </ul>
          }
        </div>
      }
    </div>

    <section class="about wrap" id="about" aria-label="About">
      <p class="statement">
        @for (w of words; track $index) {
          <span [class.hl]="highlight.has(w)">{{ w }} </span>
        }
      </p>

      <div class="stats">
        @for (s of p.stats; track s.label; let i = $index) {
          <div class="stat" [appReveal]="i * 100">
            <strong><span [appCountUp]="s.value"></span>{{ s.suffix }}</strong>
            <span>{{ s.label }}</span>
          </div>
        }
        <ul class="langs" appReveal="300" aria-label="Languages">
          @for (l of langs; track l) { <li>{{ l }}</li> }
        </ul>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; overflow-x: clip; }

    .marquee {
      display: grid;
      gap: 0.25rem;
      padding: 1.5rem 0;
      border-block: 1px solid var(--border);
      overflow: hidden;
      transform: rotate(-1.5deg) scale(1.03);
      background: var(--bg);
    }

    .track {
      display: flex;
      width: max-content;
      animation: scroll 40s linear infinite;

      &.reverse { animation-direction: reverse; animation-duration: 48s; opacity: 0.35; }
      &:hover { animation-play-state: paused; }
    }

    ul { display: flex; list-style: none; margin: 0; padding: 0; }

    .track li {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      padding-right: 1.5rem;
      font-family: var(--font-name);
      font-size: clamp(2rem, 4.4vw, 3.6rem);
      text-transform: uppercase;
      white-space: nowrap;

      span { color: var(--lime); font-size: 0.6em; }
    }

    @keyframes scroll { to { transform: translateX(-50%); } }

    .about { padding-block: clamp(6rem, 14vw, 11rem); }

    .statement {
      margin: 0 0 clamp(4rem, 8vw, 6rem);
      font-size: clamp(1.8rem, 4.4vw, 3.9rem);
      font-weight: 600;
      line-height: 1.12;
      letter-spacing: -0.035em;
      max-width: 22ch;
      text-wrap: balance;

      span { transition: color 0.3s; }
      .hl { color: var(--lime); }
    }

    /* Words light up one by one as the sentence scrolls through the viewport. */
    @supports (animation-timeline: view()) {
      .statement span {
        animation: lit linear both;
        animation-timeline: view();
        animation-range: entry 60% cover 45%;
      }
      @keyframes lit { from { opacity: 0.15; } }
    }

    .stats {
      display: grid;
      grid-template-columns: repeat(3, auto) 1fr;
      align-items: end;
      gap: clamp(2rem, 6vw, 5rem);
      border-top: 1px solid var(--border);
      padding-top: 2.5rem;
    }

    .stat {
      strong {
        display: block;
        font-family: var(--font-display);
        font-size: clamp(3rem, 7vw, 5.5rem);
        font-weight: 800;
        line-height: 0.9;
        letter-spacing: -0.04em;
      }
      > span {
        font-family: var(--font-mono);
        font-size: 0.8rem;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--muted);
      }
    }

    .langs {
      justify-self: end;
      flex-wrap: wrap;
      gap: 0.5rem;

      li {
        padding: 0.45rem 0.9rem;
        border: 1px solid var(--border);
        border-radius: 99px;
        font-size: 0.85rem;
        color: var(--muted);
      }
    }

    @media (max-width: 760px) {
      .stats { grid-template-columns: repeat(3, 1fr); }
      .langs { grid-column: 1 / -1; justify-self: start; }
    }
  `,
})
export class About {
  protected readonly p = profile;
  protected readonly stack = stack;
  protected readonly reversed = [...stack].reverse();
  protected readonly langs = languages;
  protected readonly words = STATEMENT.split(' ');
  protected readonly highlight = new Set(['Angular', 'Spring', 'Boot', 'design', 'systems', 'AI', 'tooling']);
}
