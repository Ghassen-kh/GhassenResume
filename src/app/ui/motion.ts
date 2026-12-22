import { afterNextRender, DestroyRef, Directive, ElementRef, inject, input, signal } from '@angular/core';

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Animates a number from 0 to `appCountUp` the first time it scrolls into view. */
@Directive({ selector: '[appCountUp]', host: { '[textContent]': 'shown()' } })
export class CountUp {
  readonly target = input.required<number>({ alias: 'appCountUp' });
  protected readonly shown = signal(0);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          const end = this.target();
          if (reducedMotion()) return this.shown.set(end);
          const start = performance.now();
          const step = (now: number) => {
            const t = Math.min(1, (now - start) / 1600);
            this.shown.set(Math.round(end * (1 - Math.pow(1 - t, 4))));
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        },
        { threshold: 0.5 },
      );
      io.observe(el);
      destroyRef.onDestroy(() => io.disconnect());
    });
  }
}

/** Exposes the pointer position as --mx/--my so CSS can draw a spotlight that follows it. */
@Directive({ selector: '[appSpotlight]', host: { '(pointermove)': 'move($event)' } })
export class Spotlight {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected move(e: PointerEvent): void {
    const r = this.el.getBoundingClientRect();
    this.el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    this.el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }
}
