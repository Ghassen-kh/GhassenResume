import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';
import { profile } from '../data/profile';
import { Magnetic } from '../ui/motion';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Magnetic],
  host: { '(pointermove)': 'spot($event)' },
  template: `
    <section class="hero" id="top" aria-label="Introduction">
      <div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="spotlight" aria-hidden="true"></div>

      <div class="wrap">
        <div class="top">
          <p class="kicker"><span class="dot"></span>{{ p.title }} · {{ p.location }}</p>
          <div class="portrait">
            <svg class="ring" viewBox="0 0 200 200" aria-hidden="true">
              <defs><path id="circle" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"/></defs>
              <text><textPath href="#circle">ANGULAR ✦ SPRING BOOT ✦ DESIGN SYSTEMS ✦ MCP ✦ </textPath></text>
            </svg>
            <img [src]="p.photo" [alt]="'Portrait of ' + p.first + ' ' + p.last" width="354" height="347" fetchpriority="high" />
          </div>
        </div>

        <h1 [attr.aria-label]="p.first + ' ' + p.last">
          <span class="line" aria-hidden="true">
            @for (ch of first; track $index) {
              <span class="ch" [style.--i]="$index">{{ ch }}</span>
            }
          </span>
          <span class="line outline" aria-hidden="true">
            @for (ch of last; track $index) {
              <span class="ch" [style.--i]="$index + first.length">{{ ch }}</span>
            }
          </span>
        </h1>

        <div class="bottom">
          <p class="builds">
            I build
            <span class="slot" aria-live="polite">
              @for (w of [word()]; track w) {
                <span class="word" animate.enter="word-in" animate.leave="word-out">{{ w }}</span>
              }
            </span>
          </p>

          <a class="cta" href="#contact" appMagnetic>
            <span>Let's talk</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M7 7h10v10"/></svg>
          </a>
        </div>

      </div>

      <a class="scroll-cue" href="#about" aria-label="Scroll to content"><span></span></a>
    </section>
  `,
  styles: `
    :host { display: block; }

    .hero {
      position: relative;
      min-height: 100svh;
      display: grid;
      align-items: center;
      overflow: hidden;
      isolation: isolate;
      padding: 7rem 0 5rem;
    }

    /* ---- background ---- */
    .aurora {
      position: absolute;
      inset: 0;
      z-index: -2;
      filter: blur(70px) saturate(1.3);
      opacity: 0.55;

      i {
        position: absolute;
        border-radius: 50%;
        animation: drift 18s ease-in-out infinite alternate;
      }
      i:nth-child(1) { width: 42vw; height: 42vw; left: -8vw; top: -10vw; background: var(--lime); opacity: 0.35; }
      i:nth-child(2) { width: 36vw; height: 36vw; right: -6vw; top: 10vh; background: var(--orange); opacity: 0.35; animation-duration: 22s; animation-delay: -6s; }
      i:nth-child(3) { width: 30vw; height: 30vw; left: 30vw; bottom: -14vw; background: var(--violet); opacity: 0.45; animation-duration: 26s; animation-delay: -12s; }
    }

    @keyframes drift {
      0% { transform: translate(0, 0) scale(1); }
      50% { transform: translate(6vw, 4vh) scale(1.15); }
      100% { transform: translate(-4vw, -3vh) scale(0.95); }
    }

    .spotlight {
      position: absolute;
      inset: 0;
      z-index: -1;
      background: radial-gradient(500px circle at var(--x, 70%) var(--y, 30%), rgb(255 255 255 / 0.07), transparent 60%);
      transition: background 0.1s;
    }

    .wrap {
      position: relative;
      width: 100%;
      max-width: var(--container);
      margin: 0 auto;
      padding-inline: var(--gutter);
    }

    .top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .kicker {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      font-family: var(--font-mono);
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--muted);
      margin: 0;
      animation: fade-up 0.8s var(--ease) 0.1s both;
    }

    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--lime);
      box-shadow: 0 0 12px var(--lime);
      animation: blink 1.6s ease-in-out infinite;
    }

    @keyframes blink { 50% { opacity: 0.3; } }

    /* ---- name ---- */
    h1 {
      margin: 0;
      font-family: var(--font-name);
      font-weight: 400;
      line-height: 0.88;
      letter-spacing: -0.01em;
      text-transform: uppercase;
    }

    .line {
      display: block;
      overflow: hidden;
      white-space: nowrap;
      padding-top: 0.04em;
      font-size: min(17vw, 13.5rem);

      &.outline {
        color: transparent;
        -webkit-text-stroke: 2px var(--text);
      }
    }

    .ch {
      display: inline-block;
      animation: rise 1s var(--ease) both;
      animation-delay: calc(0.25s + var(--i) * 0.045s);
      transition: color 0.3s, transform 0.3s var(--ease);

      &:hover { color: var(--lime); transform: translateY(-0.06em) rotate(-4deg); -webkit-text-stroke-color: var(--lime); }
    }

    @keyframes rise {
      from { transform: translateY(110%) rotate(8deg); opacity: 0; }
    }

    @keyframes fade-up {
      from { transform: translateY(16px); opacity: 0; }
    }

    /* ---- rotating line + CTA ---- */
    .bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1.5rem;
      margin-top: 2.5rem;
      animation: fade-up 0.9s var(--ease) 1.1s both;
    }

    .builds {
      margin: 0;
      font-size: clamp(1.3rem, 2.6vw, 2.1rem);
      font-weight: 500;
      letter-spacing: -0.02em;
      display: flex;
      align-items: baseline;
      gap: 0.4em;
      flex-wrap: wrap;
    }

    .slot {
      position: relative;
      display: inline-grid;
      overflow: hidden;
      height: 1.25em;
      color: var(--lime);
      font-family: var(--font-display);
      font-weight: 700;

      > .word { grid-area: 1 / 1; white-space: nowrap; }
    }

    .word-in { animation: word-in 0.55s var(--ease) both; }
    .word-out { animation: word-out 0.45s var(--ease) both; }
    @keyframes word-in { from { transform: translateY(100%); opacity: 0; } }
    @keyframes word-out { to { transform: translateY(-100%); opacity: 0; } }

    .cta {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1.1rem 1.6rem;
      border-radius: 999px;
      background: var(--lime);
      color: #0a0a0a;
      font-weight: 700;
      font-size: 1.05rem;

      svg { width: 1.2rem; height: 1.2rem; transition: transform 0.3s var(--ease); }
      &:hover svg { transform: rotate(45deg); }
    }

    /* ---- portrait ---- */
    .portrait {
      position: relative;
      flex: none;
      width: clamp(7.5rem, 12vw, 10.5rem);
      aspect-ratio: 1;
      animation: pop-in 1.1s var(--ease) 0.7s both;

      img {
        position: absolute;
        inset: 16%;
        width: 68%;
        height: 68%;
        object-fit: cover;
        border-radius: 50%;
        filter: grayscale(1) contrast(1.05);
        transition: filter 0.5s;
      }
      &:hover img { filter: none; }
    }

    .ring {
      width: 100%;
      height: 100%;
      animation: spin 18s linear infinite;
      font-family: var(--font-mono);
      font-size: 13px;
      letter-spacing: 3px;
      fill: var(--text);
    }

    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes pop-in { from { transform: scale(0.6) rotate(-30deg); opacity: 0; } }

    .scroll-cue {
      position: absolute;
      left: 50%;
      bottom: 1.75rem;
      width: 26px;
      height: 42px;
      margin-left: -13px;
      border: 1.5px solid var(--muted);
      border-radius: 99px;
      animation: fade-up 1s var(--ease) 1.6s both;

      span {
        position: absolute;
        left: 50%;
        top: 8px;
        width: 4px;
        height: 8px;
        margin-left: -2px;
        border-radius: 4px;
        background: var(--lime);
        animation: wheel 1.8s var(--ease) infinite;
      }
    }

    @keyframes wheel { to { transform: translateY(14px); opacity: 0; } }

    @media (max-width: 760px) {
      .hero { align-items: start; padding-top: 6rem; }
      .top { flex-direction: column-reverse; align-items: start; gap: 1.25rem; margin-bottom: 1.5rem; }
      .cta { width: 100%; justify-content: center; }
    }
  `,
})
export class Hero {
  protected readonly p = profile;
  protected readonly first = [...profile.first];
  protected readonly last = [...profile.last];
  protected readonly word = signal(profile.builds[0]);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      let i = 0;
      const id = setInterval(() => {
        i = (i + 1) % profile.builds.length;
        this.word.set(profile.builds[i]);
      }, 2400);
      destroyRef.onDestroy(() => clearInterval(id));
    });
  }

  protected spot(e: PointerEvent): void {
    const r = this.el.getBoundingClientRect();
    this.el.style.setProperty('--x', `${e.clientX - r.left}px`);
    this.el.style.setProperty('--y', `${e.clientY - r.top}px`);
  }
}
