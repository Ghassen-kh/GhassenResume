import { ChangeDetectionStrategy, Component } from '@angular/core';
import { languages, skills } from '../data/profile';
import { Spotlight } from '../ui/motion';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal, Spotlight],
  template: `
    <section class="section wrap" id="skills" aria-labelledby="skills-title">
      <header class="section-head" appReveal>
        <div>
          <span class="label">Skills</span>
          <h2 class="title" id="skills-title">The <em>toolkit</em></h2>
        </div>
      </header>

      <div class="grid">
        @for (g of groups; track g.name; let i = $index) {
          <div class="group" appSpotlight [appReveal]="i * 80">
            <h3><span class="idx">0{{ i + 1 }}</span>{{ g.name }}</h3>
            <ul>
              @for (s of g.items; track s) { <li>{{ s }}</li> }
            </ul>
          </div>
        }
      </div>

      <div class="langs" appReveal>
        <span class="label">Languages</span>
        <ul>
          @for (l of langs; track l.name) {
            <li><strong>{{ l.name }}</strong> <span>{{ l.level }}</span></li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      border: 1px solid var(--border);
      border-radius: 1.5rem;
      background: var(--surface);
      overflow: hidden;
    }

    .group {
      position: relative;
      padding: 1.75rem 1.5rem 2rem;
      transition: background 0.3s;

      & + & { border-left: 1px solid var(--border); }

      &::before {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(220px circle at var(--mx, 50%) var(--my, -50%), var(--accent-soft), transparent 70%);
        opacity: 0;
        transition: opacity 0.3s;
        pointer-events: none;
      }
      &:hover::before { opacity: 1; }
    }

    h3 {
      display: flex;
      align-items: baseline;
      gap: 0.6rem;
      margin: 0 0 1.25rem;
      font-size: 0.95rem;
      font-weight: 600;
    }

    .idx { font-family: var(--font-mono); font-size: 0.72rem; font-weight: 400; color: var(--accent); }

    .group ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 0.45rem; }
    .group li { color: var(--muted); font-size: 0.92rem; transition: color 0.2s, transform 0.3s var(--ease); }
    .group li:hover { color: var(--text); transform: translateX(3px); }

    .langs {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem 2.5rem;
      margin-top: 2rem;
      padding: 1.25rem 1.5rem;
      border: 1px solid var(--border);
      border-radius: 1rem;

      ul { display: flex; flex-wrap: wrap; gap: 0.5rem 2rem; margin: 0; padding: 0; list-style: none; }
      strong { font-weight: 500; }
      li span { color: var(--faint); font-size: 0.85rem; margin-left: 0.3rem; }
    }

    @media (max-width: 860px) {
      .grid { grid-template-columns: 1fr 1fr; }
      .group:nth-child(3) { border-left: 0; }
      .group:nth-child(n + 3) { border-top: 1px solid var(--border); }
    }

    @media (max-width: 520px) {
      .grid { grid-template-columns: 1fr; }
      .group + .group { border-left: 0; border-top: 1px solid var(--border); }
    }
  `,
})
export class Skills {
  protected readonly groups = skills;
  protected readonly langs = languages;
}
