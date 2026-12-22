import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { profile } from '../data/profile';
import { Magnetic } from '../ui/motion';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Magnetic, Reveal],
  template: `
    <section class="contact" id="contact" aria-labelledby="contact-title">
      <div class="big" aria-hidden="true">
        <div class="run">
          @for (n of [0, 1, 2, 3]; track n) { <span>Let's talk <i>✦</i></span> }
        </div>
      </div>

      <div class="wrap inner">
        <h2 id="contact-title" class="sr-only">Contact</h2>

        <a class="orb" [href]="'mailto:' + p.email" appMagnetic appReveal>
          <span>Say<br />hello</span>
        </a>

        <div class="side" appReveal="150">
          <button type="button" class="email" (click)="copy()">
            {{ p.email }}
            <em>{{ copied() ? 'copied ✓' : 'click to copy' }}</em>
          </button>
          <ul>
            @for (l of p.links; track l.href) {
              <li><a [href]="l.href" target="_blank" rel="noopener">{{ l.label }} <span aria-hidden="true">↗</span></a></li>
            }
          </ul>
        </div>
      </div>

      <footer class="wrap foot">
        <span>© {{ year }} {{ p.first }} {{ p.last }}</span>
        <span>{{ p.location }}</span>
      </footer>
    </section>
  `,
  styles: `
    .contact { padding-top: clamp(5rem, 10vw, 8rem); overflow: hidden; }

    .big { overflow: hidden; }

    .run {
      display: flex;
      width: max-content;
      animation: run 22s linear infinite;

      span {
        font-family: var(--font-name);
        font-weight: 400;
        font-size: clamp(5rem, 18vw, 16rem);
        line-height: 1;
        letter-spacing: -0.01em;
        text-transform: uppercase;
        white-space: nowrap;
        padding-right: 0.3em;
      }

      span:nth-child(even) { color: transparent; -webkit-text-stroke: 1.5px var(--text); }
      i { font-style: normal; color: var(--lime); font-size: 0.4em; vertical-align: middle; }
    }

    @keyframes run { to { transform: translateX(-50%); } }

    .inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 3rem;
      padding-block: clamp(3rem, 6vw, 5rem);
    }

    .orb {
      display: grid;
      place-items: center;
      width: clamp(10rem, 18vw, 13rem);
      aspect-ratio: 1;
      border-radius: 50%;
      background: var(--lime);
      color: #0a0a0a;
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 1.6rem;
      line-height: 1;
      text-align: center;
      text-transform: uppercase;
      box-shadow: 0 0 0 0 color-mix(in oklab, var(--lime) 50%, transparent);
      animation: ping 2.8s ease-out infinite;

      &:hover { animation: none; }
    }

    @keyframes ping { 70%, 100% { box-shadow: 0 0 0 28px transparent; } }

    .side { display: grid; gap: 1.5rem; justify-items: end; }

    .email {
      all: unset;
      cursor: pointer;
      text-align: right;
      font-size: clamp(1.2rem, 2.6vw, 2rem);
      font-weight: 600;
      letter-spacing: -0.02em;
      background: linear-gradient(var(--lime), var(--lime)) 0 100% / 0 2px no-repeat;
      transition: background-size 0.5s var(--ease);

      &:hover, &:focus-visible { background-size: 100% 2px; }
      em { display: block; font-style: normal; font-family: var(--font-mono); font-size: 0.75rem; color: var(--muted); font-weight: 400; margin-top: 0.3rem; }
    }

    ul { display: flex; gap: 1.5rem; list-style: none; margin: 0; padding: 0; }
    ul a { color: var(--muted); font-weight: 500; transition: color 0.2s; span { display: inline-block; transition: transform 0.3s var(--ease); } }
    ul a:hover { color: var(--text); span { transform: translate(3px, -3px); } }

    .foot {
      display: flex;
      justify-content: space-between;
      padding-block: 1.5rem 2rem;
      border-top: 1px solid var(--border);
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }

    @media (max-width: 640px) {
      .inner { justify-content: center; }
      .side { justify-items: center; }
      .email { text-align: center; }
    }
  `,
})
export class Contact {
  protected readonly p = profile;
  protected readonly year = new Date().getFullYear();
  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.p.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      location.href = 'mailto:' + this.p.email;
    }
  }
}
