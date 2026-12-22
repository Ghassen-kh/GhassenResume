import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile, stack } from '../data/profile';
import { CountUp } from '../ui/motion';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal, CountUp],
  template: `
    <section class="hero wrap" id="top" aria-labelledby="hero-name">
      <div class="glow" aria-hidden="true"></div>

      <div class="copy">
        <p class="badge" appReveal>
          <span class="dot"></span>{{ p.title }} · {{ p.location }}
        </p>

        <h1 id="hero-name">
          @for (w of nameWords; track $index) {
            <span class="word" [style.--d]="200 + $index * 120 + 'ms'">{{ w }}</span>
          }
        </h1>

        <p class="intro" appReveal="450">{{ p.intro }}</p>

        <div class="actions" appReveal="600">
          <a class="btn btn-dark" [href]="'mailto:' + p.email">
            Get in touch
            <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M7 7h10v10"/></svg>
          </a>
          @for (l of p.links; track l.href) {
            <a class="btn" [href]="l.href" target="_blank" rel="noopener">{{ l.label }}</a>
          }
        </div>
      </div>

      <figure class="portrait" appReveal="250">
        <div class="frame">
          <img [src]="p.photo" [alt]="'Portrait of ' + p.name" width="354" height="347" fetchpriority="high" />
        </div>
        <figcaption>
          <span class="live"></span> Building with Angular & MCP
        </figcaption>
      </figure>
    </section>

    <div class="wrap">
      <div class="stats" appReveal>
        @for (s of p.stats; track s.label) {
          <div class="stat">
            <strong><span [appCountUp]="s.value"></span>{{ s.suffix }}</strong>
            <span>{{ s.label }}</span>
          </div>
        }
      </div>
    </div>

    <div class="marquee" aria-label="Technologies">
      <div class="track">
        @for (copy of [0, 1]; track copy) {
          <ul [attr.aria-hidden]="copy === 1">
            @for (s of stack; track s) { <li>{{ s }}</li> }
          </ul>
        }
      </div>
    </div>
  `,
  styles: `
    :host { display: block; overflow-x: clip; }

    .hero {
      position: relative;
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      align-items: center;
      gap: clamp(2rem, 6vw, 5rem);
      padding-top: clamp(8rem, 18vh, 11rem);
      padding-bottom: clamp(3rem, 6vw, 4.5rem);
    }

    .glow {
      position: absolute;
      inset: 0 -20% auto;
      height: 700px;
      z-index: -1;
      pointer-events: none;
      background:
        radial-gradient(40% 50% at 75% 30%, var(--accent-soft), transparent 70%),
        radial-gradient(30% 40% at 20% 10%, rgb(255 170 120 / 0.1), transparent 70%);
      animation: breathe 10s ease-in-out infinite alternate;
    }

    @keyframes breathe { to { transform: translate3d(-3%, 2%, 0) scale(1.05); opacity: 0.8; } }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      margin: 0 0 1.75rem;
      padding: 0.35rem 0.8rem 0.35rem 0.65rem;
      border: 1px solid var(--border);
      border-radius: 999px;
      background: var(--surface);
      font-size: 0.82rem;
      color: var(--muted);
      box-shadow: var(--shadow);
    }

    .dot, .live {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #22c55e;
      box-shadow: 0 0 0 0 rgb(34 197 94 / 0.5);
      animation: ping 2.2s infinite;
    }

    @keyframes ping { 70%, 100% { box-shadow: 0 0 0 7px rgb(34 197 94 / 0); } }

    h1 {
      margin: 0;
      font-family: var(--font-serif);
      font-weight: 400;
      font-size: clamp(3.4rem, 8.4vw, 6.6rem);
      line-height: 0.95;
      letter-spacing: -0.03em;
    }

    .word {
      display: inline-block;
      margin-right: 0.22em;
      animation: word 1.2s var(--ease) var(--d) both;

      &:last-child { font-style: italic; color: var(--muted); }
    }

    @keyframes word {
      from { opacity: 0; filter: blur(12px); transform: translateY(30%); }
    }

    .intro {
      max-width: 30rem;
      margin: 1.75rem 0 2.25rem;
      font-size: 1.15rem;
      color: var(--muted);
      text-wrap: pretty;
    }

    .actions { display: flex; flex-wrap: wrap; gap: 0.6rem; }

    /* Portrait with a slowly rotating gradient border. */
    .portrait { margin: 0; justify-self: end; width: min(100%, 340px); }

    .frame {
      position: relative;
      aspect-ratio: 4 / 5;
      padding: 2px;
      border-radius: 1.75rem;
      overflow: hidden;
      box-shadow: var(--shadow-lg);
      isolation: isolate;

      &::before {
        content: '';
        position: absolute;
        inset: -50%;
        z-index: -1;
        background: conic-gradient(from 0deg, transparent 0 60%, var(--accent) 75%, #ffb27a 85%, transparent 95%);
        animation: spin 6s linear infinite;
      }

      &::after {
        content: '';
        position: absolute;
        inset: 2px;
        z-index: -1;
        border-radius: calc(1.75rem - 2px);
        background: var(--border);
      }

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: 50% 30%;
        border-radius: calc(1.75rem - 2px);
        transition: transform 1.2s var(--ease);
      }

      &:hover img { transform: scale(1.04); }
    }

    @keyframes spin { to { transform: rotate(360deg); } }

    figcaption {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      margin-top: 1rem;
      font-size: 0.82rem;
      color: var(--muted);
    }

    .stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      border-block: 1px solid var(--border);
    }

    .stat {
      padding: 1.75rem 0;

      & + & { padding-left: 2rem; border-left: 1px solid var(--border); }

      strong {
        display: block;
        font-family: var(--font-serif);
        font-weight: 400;
        font-size: clamp(2.4rem, 5vw, 3.4rem);
        line-height: 1;
        letter-spacing: -0.02em;
      }

      > span { font-size: 0.88rem; color: var(--muted); }
    }

    .marquee {
      margin-top: clamp(2.5rem, 5vw, 3.5rem);
      overflow: hidden;
      mask-image: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent);
    }

    .track {
      display: flex;
      width: max-content;
      animation: slide 45s linear infinite;
    }

    ul { display: flex; margin: 0; padding: 0; list-style: none; }

    li {
      padding: 0 1.75rem;
      font-size: 1.05rem;
      font-weight: 500;
      color: var(--faint);
      white-space: nowrap;
      transition: color 0.2s;

      &:hover { color: var(--text); }
    }

    @keyframes slide { to { transform: translateX(-50%); } }

    @media (max-width: 820px) {
      .hero { grid-template-columns: 1fr; padding-top: 7rem; }
      .portrait { order: -1; justify-self: start; width: 9rem; figcaption { display: none; } }
      .frame { border-radius: 1.25rem; img { border-radius: calc(1.25rem - 2px); } &::after { border-radius: calc(1.25rem - 2px); } }
      .stat + .stat { padding-left: 1rem; }
      .stat > span { font-size: 0.78rem; }
    }
  `,
})
export class Hero {
  protected readonly p = profile;
  protected readonly stack = stack;
  protected readonly nameWords = profile.name.split(' ');
}
