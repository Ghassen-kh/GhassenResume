import { ChangeDetectionStrategy, Component } from '@angular/core';
import { work } from '../data/profile';
import { Tilt } from '../ui/motion';
import { Reveal } from '../ui/reveal';

/** Each card carries a small looping CSS illustration instead of a paragraph. */
@Component({
  selector: 'app-work',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Tilt, Reveal],
  template: `
    <section class="wrap section" id="work" aria-labelledby="work-title">
      <h2 class="section-title" id="work-title" appReveal><span>02</span>Selected work</h2>

      <div class="grid">
        @for (item of items; track item.title; let i = $index) {
          <article class="card" appTilt [appReveal]="(i % 2) * 120">
            <div class="visual" aria-hidden="true">
              @switch (item.visual) {
                @case ('chat') {
                  <div class="chat">
                    <p class="msg you">Build a claims table</p>
                    <p class="msg ai"><b>✦</b> &lt;ds-table&gt; with 6 columns…</p>
                    <div class="mini-table"><i></i><i></i><i></i></div>
                  </div>
                }
                @case ('grid') {
                  <div class="kit">
                    @for (n of nine; track n) { <i [style.--n]="n"></i> }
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
                    <div class="check">✓ filled</div>
                  </div>
                }
              }
            </div>
            <div class="glare" aria-hidden="true"></div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.line }}</p>
            <ul>
              @for (t of item.tags; track t) { <li>{{ t }}</li> }
            </ul>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.25rem;
      perspective: 1200px;
    }

    .card {
      position: relative;
      padding: 1.25rem 1.25rem 1.75rem;
      border-radius: 1.5rem;
      background: var(--surface);
      border: 1px solid var(--border);
      overflow: hidden;
      transform: rotateX(var(--rx, 0)) rotateY(var(--ry, 0));
      transform-style: preserve-3d;
      transition: transform 0.25s ease-out, border-color 0.3s;

      &:hover { border-color: color-mix(in oklab, var(--lime) 50%, transparent); }
      &:hover .glare { opacity: 1; }

      h3 { margin: 1.5rem 0.5rem 0.4rem; font-family: var(--font-display); font-size: 1.7rem; font-weight: 700; letter-spacing: -0.02em; }
      p { margin: 0 0.5rem 1rem; color: var(--muted); }

      ul { display: flex; gap: 0.4rem; list-style: none; margin: 0 0.5rem; padding: 0; }
      li { font-family: var(--font-mono); font-size: 0.72rem; padding: 0.3rem 0.65rem; border-radius: 99px; background: var(--surface-2); color: var(--muted); }
    }

    .glare {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: radial-gradient(400px circle at var(--mx, 50%) var(--my, 50%), rgb(255 255 255 / 0.08), transparent 50%);
      opacity: 0;
      transition: opacity 0.3s;
    }

    .visual {
      height: 15rem;
      border-radius: 1rem;
      background:
        radial-gradient(circle at 1px 1px, rgb(255 255 255 / 0.07) 1px, transparent 0) 0 0 / 18px 18px,
        var(--surface-2);
      display: grid;
      place-items: center;
      overflow: hidden;
    }

    /* chat → AI → table */
    .chat { width: 78%; display: grid; gap: 0.5rem; font-size: 0.8rem; }
    .msg { margin: 0; padding: 0.55rem 0.8rem; border-radius: 0.9rem; width: fit-content; animation: chat 6s var(--ease) infinite both; }
    .you { justify-self: end; background: var(--text); color: var(--bg); }
    .ai { background: var(--bg); border: 1px solid var(--border); font-family: var(--font-mono); font-size: 0.72rem; animation-delay: 0.6s; b { color: var(--lime); } }
    .mini-table { display: grid; gap: 4px; padding: 0.6rem; border-radius: 0.6rem; background: var(--bg); animation: chat 6s var(--ease) 1.3s infinite both; }
    .mini-table i { height: 8px; border-radius: 3px; background: color-mix(in oklab, var(--lime) 60%, transparent); }
    .mini-table i:nth-child(2) { width: 80%; opacity: 0.5; } .mini-table i:nth-child(3) { width: 60%; opacity: 0.3; }
    @keyframes chat { 0%, 5% { opacity: 0; transform: translateY(10px); } 15%, 85% { opacity: 1; transform: none; } 100% { opacity: 0; } }

    /* component kit: tiles light up in sequence */
    .kit { display: grid; grid-template-columns: repeat(3, 3.4rem); gap: 0.6rem; }
    .kit i { height: 3.4rem; border-radius: 0.8rem; background: var(--bg); border: 1px solid var(--border); animation: tile 4.5s ease-in-out infinite; animation-delay: calc(var(--n) * 0.18s); }
    .kit i:nth-child(odd) { border-radius: 50%; }
    @keyframes tile { 0%, 30%, 100% { background: var(--bg); transform: none; } 15% { background: var(--lime); transform: scale(0.9) rotate(6deg); } }

    /* chart: bars grow */
    .chart { display: flex; align-items: end; gap: 0.6rem; height: 9rem; }
    .chart i { width: 1.6rem; height: calc(var(--h) * 1%); border-radius: 0.4rem 0.4rem 0.2rem 0.2rem; background: linear-gradient(var(--orange), color-mix(in oklab, var(--orange) 30%, transparent)); transform-origin: bottom; animation: grow 3.6s var(--ease) infinite; animation-delay: calc(var(--n) * 0.12s); }
    .chart i:nth-child(5) { background: linear-gradient(var(--lime), color-mix(in oklab, var(--lime) 30%, transparent)); }
    @keyframes grow { 0% { transform: scaleY(0.1); } 40%, 80% { transform: scaleY(1); } 100% { transform: scaleY(0.1); } }

    /* form fields fill themselves */
    .form { width: 70%; display: grid; gap: 0.7rem; }
    .field { display: grid; gap: 0.3rem; }
    .field span { width: 35%; height: 6px; border-radius: 3px; background: var(--muted); opacity: 0.4; }
    .field i { height: 1.9rem; border-radius: 0.5rem; background: var(--bg); border: 1px solid var(--border); position: relative; overflow: hidden; }
    .field i::after { content: ''; position: absolute; inset: 0.6rem auto 0.6rem 0.6rem; border-radius: 3px; background: var(--violet); width: 0; animation: type 4s steps(14) infinite; animation-delay: calc(var(--n) * 0.7s); }
    .field:nth-child(2) i::after { background: var(--lime); }
    @keyframes type { 0% { width: 0; } 40%, 90% { width: 60%; } 100% { width: 0; } }
    .check { justify-self: end; font-family: var(--font-mono); font-size: 0.75rem; color: var(--lime); animation: chat 4s var(--ease) 2s infinite both; }

    @media (max-width: 760px) {
      .grid { grid-template-columns: 1fr; }
      .visual { height: 12rem; }
    }
  `,
})
export class Work {
  protected readonly items = work;
  protected readonly nine = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  protected readonly bars = [35, 55, 42, 70, 92, 64, 80];
}
