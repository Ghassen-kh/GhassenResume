import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { profile } from '../data/profile';
import { Spotlight } from '../ui/motion';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal, Spotlight],
  template: `
    <section class="section wrap" id="contact" aria-labelledby="contact-title">
      <div class="card" appSpotlight appReveal>
        <div class="orbit" aria-hidden="true"><i></i><i></i><i></i></div>

        <span class="label">Contact</span>
        <h2 class="title" id="contact-title">Let's build something <em>together</em></h2>

        <div class="actions">
          <a class="btn btn-dark" [href]="'mailto:' + p.email">
            {{ p.email }}
            <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M7 7h10v10"/></svg>
          </a>
          <button type="button" class="btn" (click)="copy()">{{ copied() ? 'Copied ✓' : 'Copy email' }}</button>
        </div>

        <ul class="links">
          @for (l of p.links; track l.href) {
            <li><a [href]="l.href" target="_blank" rel="noopener">{{ l.label }} ↗</a></li>
          }
        </ul>
      </div>
    </section>

    <footer class="wrap foot">
      <span>© {{ year }} {{ p.name }}</span>
      <span>{{ p.location }}</span>
    </footer>
  `,
  styles: `
    .card {
      position: relative;
      overflow: hidden;
      isolation: isolate;
      padding: clamp(2.5rem, 7vw, 5rem);
      border-radius: 2rem;
      border: 1px solid var(--border);
      background:
        radial-gradient(500px circle at var(--mx, 80%) var(--my, 0%), var(--accent-soft), transparent 60%),
        var(--surface);
      text-align: center;

      .title { max-width: 16ch; margin: 0.75rem auto 2.25rem; font-size: clamp(2.4rem, 6vw, 4.4rem); }
    }

    /* Concentric rings drifting outward behind the content. */
    .orbit {
      position: absolute;
      inset: 0;
      z-index: -1;
      display: grid;
      place-items: center;
      pointer-events: none;

      i {
        grid-area: 1 / 1;
        width: 30rem;
        aspect-ratio: 1;
        border-radius: 50%;
        border: 1px solid var(--border);
        animation: ripple 9s linear infinite;
        opacity: 0;
      }
      i:nth-child(2) { animation-delay: -3s; }
      i:nth-child(3) { animation-delay: -6s; }
    }

    @keyframes ripple {
      0% { transform: scale(0.3); opacity: 0; }
      30% { opacity: 1; }
      100% { transform: scale(2.2); opacity: 0; }
    }

    .actions { display: flex; justify-content: center; flex-wrap: wrap; gap: 0.6rem; }

    .links {
      display: flex;
      justify-content: center;
      gap: 1.75rem;
      margin: 2rem 0 0;
      padding: 0;
      list-style: none;

      a { color: var(--muted); font-size: 0.92rem; transition: color 0.2s; &:hover { color: var(--text); } }
    }

    .foot {
      display: flex;
      justify-content: space-between;
      padding-block: 0 2.5rem;
      font-size: 0.82rem;
      color: var(--faint);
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
