import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { profile } from '../data/profile';
import { Icon } from '../ui/icon';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, Reveal],
  template: `
    <section class="section container" id="contact" aria-labelledby="contact-title">
      <div class="cta card" appReveal>
        <div class="cta-glow" aria-hidden="true"></div>
        <p class="eyebrow">06 · Contact</p>
        <h2 id="contact-title">Let's build something <span class="gradient-text">people actually use.</span></h2>
        <p class="lede">Open to conversations about Angular platforms, design systems and AI-assisted engineering.</p>

        <div class="email-row">
          <a class="btn btn-primary" [href]="'mailto:' + p.email"><app-icon name="mail" /> {{ p.email }}</a>
          <button type="button" class="btn btn-ghost" (click)="copy()" [attr.aria-label]="copied() ? 'Email copied' : 'Copy email address'">
            <app-icon [name]="copied() ? 'done' : 'copy'" /> {{ copied() ? 'Copied' : 'Copy' }}
          </button>
        </div>

        <ul class="links">
          @for (link of p.links; track link.href) {
            <li>
              <a [href]="link.href" target="_blank" rel="noopener">
                <app-icon [name]="link.label.toLowerCase()" />
                <span>{{ link.label }}</span>
                <app-icon name="arrow-up-right" class="arrow" />
              </a>
            </li>
          }
        </ul>
      </div>
    </section>

    <footer class="container footer">
      <span>© {{ year }} {{ p.name }}</span>
      <span>Built with Angular · {{ p.location }}</span>
    </footer>
  `,
  styles: `
    .cta {
      position: relative;
      overflow: hidden;
      isolation: isolate;
      padding: clamp(2rem, 6vw, 4.5rem);
      text-align: center;

      h2 { font-size: clamp(2rem, 4.5vw, 3.4rem); max-width: 18ch; margin-inline: auto; }
      .lede { color: var(--muted); max-width: 34rem; margin: 0 auto 2rem; font-size: 1.1rem; }
    }

    .cta-glow {
      position: absolute;
      inset: -40% 10% auto;
      height: 90%;
      z-index: -1;
      background: radial-gradient(closest-side, color-mix(in oklab, var(--accent) 35%, transparent), transparent);
      filter: blur(40px);
    }

    .email-row {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-bottom: 2rem;
    }

    .links {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 0.75rem;
      list-style: none;
      padding: 0;
      margin: 0;

      a {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.6rem 1rem;
        border-radius: 999px;
        border: 1px solid var(--border);
        color: var(--muted);
        transition: color 0.2s, border-color 0.2s;

        &:hover { color: var(--text); border-color: var(--border-strong); }
      }

      .arrow { --icon-size: 0.9em; opacity: 0.6; }
    }

    .footer {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.5rem;
      padding-block: 2rem 3rem;
      color: var(--muted);
      font-size: 0.85rem;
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
