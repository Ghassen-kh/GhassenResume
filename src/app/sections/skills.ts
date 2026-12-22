import { ChangeDetectionStrategy, Component } from '@angular/core';
import { education, languages, skills } from '../data/profile';
import { Icon } from '../ui/icon';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, Reveal],
  template: `
    <section class="section container" id="skills" aria-labelledby="skills-title">
      <header class="section-head" appReveal>
        <p class="eyebrow">04 · Skills</p>
        <h2 id="skills-title">The toolbox.</h2>
      </header>

      <div class="skill-grid">
        @for (group of groups; track group.name; let i = $index) {
          <article class="card group" [class.featured]="i === 0" [appReveal]="i * 60">
            <h3><app-icon [name]="group.icon" /> {{ group.name }}</h3>
            <ul>
              @for (item of group.items; track item) {
                <li>{{ item }}</li>
              }
            </ul>
          </article>
        }
      </div>

      <div class="split">
        <article class="card edu" appReveal>
          <h3><app-icon name="cap" /> Education</h3>
          <p class="degree">{{ edu.degree }}</p>
          <p class="school">{{ edu.school }}</p>
          <p class="meta">{{ edu.detail }} · <span class="mono">{{ edu.start }} — {{ edu.end }}</span></p>
        </article>

        <article class="card langs" appReveal="80">
          <h3><app-icon name="globe" /> Languages</h3>
          <ul>
            @for (lang of langs; track lang.name) {
              <li>
                <span class="lang-name">{{ lang.name }}</span>
                <span class="meter" role="meter" [attr.aria-valuenow]="lang.value" aria-valuemin="0" aria-valuemax="100" [attr.aria-label]="lang.name + ': ' + lang.level">
                  <span [style.width.%]="lang.value"></span>
                </span>
                <span class="lang-level">{{ lang.level }}</span>
              </li>
            }
          </ul>
        </article>
      </div>
    </section>
  `,
  styles: `
    .skill-grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 1rem;
    }

    .group {
      grid-column: span 2;
      padding: 1.5rem;

      &.featured { grid-column: span 4; }
      &:nth-child(2) { grid-column: span 2; }
      &:nth-child(n + 3) { grid-column: span 2; }
    }

    h3 {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      margin: 0 0 1rem;
      font-size: 1rem;
      color: var(--text);

      app-icon { color: var(--accent); }
    }

    .group ul {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      list-style: none;
      padding: 0;
      margin: 0;

      li {
        padding: 0.35rem 0.75rem;
        border-radius: 0.6rem;
        font-size: 0.88rem;
        background: var(--surface-2);
        border: 1px solid var(--border);
      }
    }

    .split {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-top: 1rem;

      > .card { padding: 1.5rem; }
    }

    .degree { font-size: 1.2rem; font-weight: 600; margin: 0 0 0.25rem; }
    .school { margin: 0 0 0.75rem; }
    .meta { color: var(--muted); margin: 0; font-size: 0.9rem; }
    .mono { font-family: var(--font-mono); }

    .langs ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      gap: 0.85rem;

      li {
        display: grid;
        grid-template-columns: 5.5rem 1fr 6.5rem;
        align-items: center;
        gap: 1rem;
        font-size: 0.92rem;
      }
    }

    .lang-level { color: var(--muted); text-align: right; font-size: 0.82rem; }

    .meter {
      height: 6px;
      border-radius: 99px;
      background: var(--surface-2);
      overflow: hidden;

      span {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: linear-gradient(90deg, var(--accent), var(--accent-2));
      }
    }

    @media (max-width: 900px) {
      .skill-grid { grid-template-columns: 1fr 1fr; }
      .group, .group.featured, .group:nth-child(n) { grid-column: span 1; }
      .group.featured { grid-column: 1 / -1; }
      .split { grid-template-columns: 1fr; }
    }

    @media (max-width: 600px) {
      .skill-grid { grid-template-columns: 1fr; }
    }
  `,
})
export class Skills {
  protected readonly groups = skills;
  protected readonly edu = education;
  protected readonly langs = languages;
}
