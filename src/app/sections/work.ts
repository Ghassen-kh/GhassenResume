import { ChangeDetectionStrategy, Component } from '@angular/core';
import { work } from '../data/profile';
import { Spotlight } from '../ui/motion';
import { Reveal } from '../ui/reveal';

/** Project cards: a quiet looping illustration, a title and one line. */
@Component({
  selector: 'app-work',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Spotlight, Reveal],
  template: `
    <section class="section wrap" id="work" aria-labelledby="work-title">
      <header class="section-head" appReveal>
        <div>
          <span class="label">Selected work</span>
          <h2 class="title" id="work-title">What I <em>build</em></h2>
        </div>
      </header>

      <div class="grid">
        @for (item of items; track item.title; let i = $index) {
          <article class="card" appSpotlight [appReveal]="(i % 2) * 120">
            <div class="visual" aria-hidden="true">
              @switch (item.visual) {
                @case ('chat') {
                  <div class="chat">
                    <p class="msg you">Create a claims table</p>
                    <p class="msg ai"><span class="spark">✦</span> Using <code>&lt;ds-table&gt;</code></p>
                    <div class="tbl"><i></i><i></i><i></i></div>
                  </div>
                }
                @case ('grid') {
                  <div class="kit">
                    <span class="c btn-c">Button</span>
                    <span class="c chip-c">Chip</span>
                    <span class="c toggle-c"><i></i></span>
                    <span class="c input-c">Search…</span>
                  </div>
                }
                @case ('chart') {
                  <div class="chart">
                    @for (h of bars; track $index) { <i [style.--h]="h" [style.--n]="$index"></i> }
                  </div>
                }
                @case ('form') {
                  <div class="form">
                    @for (n of [0, 1, 2]; track n) {
                      <div class="field"><span></span><i [style.--n]="n"></i></div>
                    }
                  </div>
                }
              }
            </div>
            <div class="text">
              <h3>{{ item.title }}</h3>
              <p>{{ item.line }}</p>
              <ul>
                @for (t of item.tags; track t) { <li>{{ t }}</li> }
              </ul>
            </div>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .card {
      position: relative;
      border-radius: 1.5rem;
      background: var(--surface);
      border: 1px solid var(--border);
      overflow: hidden;
      transition: transform 0.5s var(--ease), box-shadow 0.5s var(--ease);

      /* Accent border that follows the pointer. */
      &::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        padding: 1px;
        background: radial-gradient(260px circle at var(--mx, -100px) var(--my, -100px), var(--accent), transparent 70%);
        -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        opacity: 0;
        transition: opacity 0.3s;
        pointer-events: none;
      }

      &:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
      &:hover::after { opacity: 1; }
    }

    .visual {
      height: 14rem;
      display: grid;
      place-items: center;
      background:
        radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0) 0 0 / 16px 16px,
        var(--surface-2);
      border-bottom: 1px solid var(--border);
      overflow: hidden;
    }

    .text { padding: 1.5rem 1.6rem 1.7rem; }
    h3 { margin: 0 0 0.35rem; font-size: 1.15rem; font-weight: 600; letter-spacing: -0.01em; }
    .text p { margin: 0 0 1rem; color: var(--muted); }
    .text ul { display: flex; flex-wrap: wrap; gap: 0.4rem; margin: 0; padding: 0; list-style: none; }
    .text li { font-size: 0.75rem; padding: 0.2rem 0.6rem; border-radius: 99px; border: 1px solid var(--border); color: var(--muted); }

    /* --- illustrations --- */
    .chat { width: 76%; display: grid; gap: 0.5rem; font-size: 0.8rem; }
    .msg { margin: 0; padding: 0.5rem 0.8rem; border-radius: 0.9rem; width: fit-content; box-shadow: var(--shadow); animation: appear 7s var(--ease) infinite both; }
    .you { justify-self: end; background: var(--text); color: var(--bg); border-bottom-right-radius: 0.25rem; }
    .ai { background: var(--surface); border: 1px solid var(--border); border-bottom-left-radius: 0.25rem; animation-delay: 0.8s; }
    .ai code { font-family: var(--font-mono); font-size: 0.72rem; color: var(--accent); }
    .spark { color: var(--accent); }
    .tbl { display: grid; gap: 5px; padding: 0.7rem; border-radius: 0.6rem; background: var(--surface); border: 1px solid var(--border); animation: appear 7s var(--ease) 1.6s infinite both; }
    .tbl i { height: 7px; border-radius: 4px; background: var(--border); }
    .tbl i:first-child { background: var(--accent-soft); }
    .tbl i:nth-child(3) { width: 70%; }
    @keyframes appear { 0%, 4% { opacity: 0; transform: translateY(8px); filter: blur(4px); } 14%, 86% { opacity: 1; transform: none; filter: none; } 100% { opacity: 0; } }

    .kit { display: grid; grid-template-columns: auto auto; gap: 0.7rem; align-items: center; }
    .c { display: inline-flex; align-items: center; justify-content: center; height: 2.2rem; padding: 0 1rem; border-radius: 0.6rem; font-size: 0.8rem; border: 1px solid var(--border); background: var(--surface); box-shadow: var(--shadow); animation: float 6s ease-in-out infinite; }
    .btn-c { background: var(--accent); border-color: var(--accent); color: #fff; }
    .chip-c { border-radius: 99px; animation-delay: -1.5s; }
    .input-c { color: var(--faint); justify-content: start; min-width: 8rem; animation-delay: -3s; }
    .toggle-c { width: 3rem; padding: 0 3px; border-radius: 99px; justify-content: start; animation-delay: -4.5s; }
    .toggle-c i { width: 1.6rem; height: 1.6rem; border-radius: 50%; background: var(--accent); animation: toggle 3s var(--ease) infinite alternate; }
    @keyframes float { 50% { transform: translateY(-5px); } }
    @keyframes toggle { 0%, 30% { transform: none; } 70%, 100% { transform: translateX(0.95rem); } }

    .chart { display: flex; align-items: end; gap: 0.55rem; height: 8.5rem; padding: 1rem 1.25rem 0; border-radius: 0.8rem; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow); }
    .chart i { width: 1.3rem; height: calc(var(--h) * 1%); border-radius: 0.3rem 0.3rem 0 0; background: var(--border); transform-origin: bottom; animation: grow 5s var(--ease) infinite; animation-delay: calc(var(--n) * 0.1s); }
    .chart i:nth-child(5) { background: var(--accent); }
    @keyframes grow { 0% { transform: scaleY(0.15); } 35%, 85% { transform: scaleY(1); } 100% { transform: scaleY(0.15); } }

    .form { width: 64%; display: grid; gap: 0.6rem; padding: 1rem; border-radius: 0.8rem; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow); }
    .field { display: grid; gap: 0.3rem; }
    .field span { width: 30%; height: 5px; border-radius: 3px; background: var(--border); }
    .field i { position: relative; height: 1.7rem; border-radius: 0.45rem; border: 1px solid var(--border); overflow: hidden; }
    .field i::after { content: ''; position: absolute; left: 0.5rem; top: 50%; height: 6px; margin-top: -3px; border-radius: 3px; background: var(--accent); width: 0; animation: type 5s steps(16) infinite; animation-delay: calc(var(--n) * 0.6s); }
    @keyframes type { 0% { width: 0; } 35%, 90% { width: 55%; } 100% { width: 0; } }

    @media (max-width: 760px) {
      .grid { grid-template-columns: 1fr; }
      .visual { height: 12rem; }
    }
  `,
})
export class Work {
  protected readonly items = work;
  protected readonly bars = [38, 56, 44, 68, 92, 62, 76];
}
