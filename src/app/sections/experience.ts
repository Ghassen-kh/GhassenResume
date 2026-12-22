import { ChangeDetectionStrategy, Component } from '@angular/core';
import { experience, profile } from '../data/profile';
import { Icon } from '../ui/icon';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, Reveal],
  template: `
    <section class="section container about" id="about" aria-labelledby="about-title">
      <header class="section-head" appReveal>
        <p class="eyebrow">01 · About</p>
        <h2 id="about-title">Product engineer at heart, platform builder by trade.</h2>
      </header>
      <div class="about-body">
        @for (para of about; track $index) {
          <p [appReveal]="$index * 80">{{ para }}</p>
        }
      </div>
    </section>

    <section class="section container" id="experience" aria-labelledby="exp-title">
      <header class="section-head" appReveal>
        <p class="eyebrow">02 · Experience</p>
        <h2 id="exp-title">Where I've been building.</h2>
      </header>

      <ol class="timeline">
        @for (role of roles; track role.company) {
          <li class="role" appReveal>
            <div class="role-meta">
              <span class="dates">{{ role.start }} — {{ role.end }}</span>
              <span class="where"><app-icon name="pin" /> {{ role.location }}</span>
            </div>

            <div class="role-body">
              <span class="dot" [class.live]="role.end === 'Present'" aria-hidden="true"></span>
              <h3>{{ role.title }}</h3>
              <p class="company"><app-icon name="briefcase" /> {{ role.company }}</p>
              @if (role.summary) {
                <p class="summary">{{ role.summary }}</p>
              }
              @if (role.points) {
                <ul class="points">
                  @for (point of role.points; track point) {
                    <li>{{ point }}</li>
                  }
                </ul>
              }
              @if (role.projects) {
                <div class="projects">
                  @for (project of role.projects; track project.name) {
                    <article class="card project">
                      <h4>{{ project.name }}</h4>
                      <p class="summary">{{ project.summary }}</p>
                      @for (h of project.highlights; track h.title) {
                        <p class="hl-title">{{ h.title }}</p>
                        <ul class="points">
                          @for (point of h.points; track point) {
                            <li>{{ point }}</li>
                          }
                        </ul>
                      }
                    </article>
                  }
                </div>
              }
            </div>
          </li>
        }
      </ol>
    </section>
  `,
  styles: `
    .about {
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      gap: clamp(1.5rem, 5vw, 4rem);
      align-items: start;

      .section-head { margin-bottom: 0; position: sticky; top: 6rem; }
    }

    .about-body p {
      font-size: 1.1rem;
      color: var(--muted);
      margin: 0 0 1.2rem;
      text-wrap: pretty;

      &:first-child { color: var(--text); font-size: 1.25rem; }
    }

    .timeline {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .role {
      display: grid;
      grid-template-columns: 11rem 1fr;
      gap: 2rem;

      & + .role .role-body { padding-top: 0; }
    }

    .role-meta {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      padding-top: 0.2rem;
      font-size: 0.85rem;
      color: var(--muted);

      .dates { font-family: var(--font-mono); color: var(--text); }
      .where { display: inline-flex; gap: 0.35rem; align-items: center; }
    }

    .role-body {
      position: relative;
      padding: 0 0 3.5rem 2rem;
      border-left: 1px solid var(--border);
    }

    .dot {
      position: absolute;
      left: -6px;
      top: 0.45rem;
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background: var(--bg);
      border: 2px solid var(--border-strong);

      &.live { border-color: var(--accent); background: var(--accent); box-shadow: 0 0 0 5px color-mix(in oklab, var(--accent) 22%, transparent); }
    }

    h3 { font-size: 1.3rem; margin: 0 0 0.4rem; letter-spacing: -0.015em; }

    .company {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      margin: 0 0 1rem;
      color: var(--accent);
      font-weight: 500;
    }

    .summary { color: var(--muted); margin: 0 0 0.75rem; }

    .points {
      margin: 0 0 0.5rem;
      padding-left: 1.1rem;
      color: var(--muted);

      li { margin-bottom: 0.35rem; }
      li::marker { color: var(--accent); }
    }

    .projects { display: grid; gap: 1rem; margin-top: 1.25rem; }

    .project {
      padding: 1.4rem 1.5rem;

      h4 { margin: 0 0 0.5rem; font-size: 1.05rem; }
    }

    .hl-title {
      margin: 0.9rem 0 0.35rem;
      font-size: 0.75rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--text);
      font-weight: 600;
    }

    @media (max-width: 800px) {
      .about { grid-template-columns: 1fr; .section-head { position: static; } }
      .role { grid-template-columns: 1fr; gap: 0.75rem; }
      .role-meta { flex-direction: row; flex-wrap: wrap; gap: 1rem; padding-left: 2rem; }
    }
  `,
})
export class Experience {
  protected readonly about = profile.about;
  protected readonly roles = experience;
}
