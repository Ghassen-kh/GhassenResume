import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { education, experience } from '../data/profile';
import { Reveal } from '../ui/reveal';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal],
  template: `
    <section class="section wrap" id="experience" aria-labelledby="exp-title">
      <header class="section-head" appReveal>
        <div>
          <span class="label">Experience</span>
          <h2 class="title" id="exp-title">Where I've <em>worked</em></h2>
        </div>
      </header>

      <ol class="timeline" #timeline>
        <span class="rail" aria-hidden="true"><span class="fill" [style.transform]="'scaleY(' + progress() + ')'"></span></span>

        @for (role of roles; track role.company; let i = $index) {
          <li class="item" appReveal>
            <span class="node" [class.current]="i === 0" aria-hidden="true"></span>
            <div class="meta">
              <span class="period">{{ role.period }}</span>
              <span class="loc">{{ role.location }}</span>
            </div>
            <div class="body">
              <h3>{{ role.company }}</h3>
              <p class="role">{{ role.title }}</p>
              <ul>
                @for (pt of role.points; track pt) { <li>{{ pt }}</li> }
              </ul>
            </div>
          </li>
        }

        <li class="item" appReveal>
          <span class="node" aria-hidden="true"></span>
          <div class="meta"><span class="period">{{ edu.period }}</span><span class="loc">Tunis</span></div>
          <div class="body">
            <h3>{{ edu.degree }}</h3>
            <p class="role">{{ edu.school }}</p>
          </div>
        </li>
      </ol>
    </section>
  `,
  styles: `
    .timeline {
      position: relative;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .rail {
      position: absolute;
      left: 11.5rem;
      top: 0.6rem;
      bottom: 0.6rem;
      width: 1px;
      background: var(--border);
    }

    .fill {
      position: absolute;
      inset: 0;
      background: linear-gradient(var(--accent), color-mix(in oklab, var(--accent) 30%, transparent));
      transform-origin: top;
      transition: transform 0.15s linear;
    }

    .item {
      position: relative;
      display: grid;
      grid-template-columns: 10rem 1fr;
      gap: 3rem;
      padding-bottom: 3.5rem;

      &:last-child { padding-bottom: 0; }
    }

    .node {
      position: absolute;
      left: calc(11.5rem - 5px);
      top: 0.45rem;
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background: var(--bg);
      border: 2px solid var(--faint);

      &.current {
        border-color: var(--accent);
        background: var(--accent);
        box-shadow: 0 0 0 5px var(--accent-soft);
        animation: pulse 2.4s ease-in-out infinite;
      }
    }

    @keyframes pulse { 50% { box-shadow: 0 0 0 9px transparent; } }

    .meta {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
      text-align: right;
      padding-top: 0.15rem;
    }

    .period { font-family: var(--font-mono); font-size: 0.82rem; color: var(--text); }
    .loc { font-size: 0.82rem; color: var(--faint); }

    h3 {
      margin: 0;
      font-family: var(--font-serif);
      font-weight: 400;
      font-size: 2rem;
      line-height: 1.1;
      letter-spacing: -0.01em;
    }

    .role { margin: 0.25rem 0 1rem; color: var(--muted); }

    ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 0.5rem; }

    ul li {
      position: relative;
      padding-left: 1.25rem;
      color: var(--text);

      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0.7em;
        width: 0.5rem;
        height: 1px;
        background: var(--faint);
      }
    }

    @media (max-width: 720px) {
      .rail { left: 5px; }
      .node { left: 0; }
      .item { grid-template-columns: 1fr; gap: 0.5rem; padding-left: 2rem; }
      .meta { flex-direction: row; gap: 0.75rem; text-align: left; }
    }
  `,
})
export class Experience {
  protected readonly roles = experience;
  protected readonly edu = education;
  protected readonly progress = signal(0);
  private readonly timeline = viewChild.required<ElementRef<HTMLElement>>('timeline');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      let frame = 0;
      // The rail fills as the timeline passes the middle of the viewport.
      const update = () => {
        frame = 0;
        const r = this.timeline().nativeElement.getBoundingClientRect();
        const p = (innerHeight * 0.6 - r.top) / r.height;
        this.progress.set(Math.min(1, Math.max(0, p)));
      };
      const onScroll = () => (frame ||= requestAnimationFrame(update));
      addEventListener('scroll', onScroll, { passive: true });
      update();
      destroyRef.onDestroy(() => {
        removeEventListener('scroll', onScroll);
        cancelAnimationFrame(frame);
      });
    });
  }
}
