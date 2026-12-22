import { afterNextRender, DestroyRef, Directive, ElementRef, inject, input, signal } from '@angular/core';

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Runs `fn` once when the host first scrolls into view. */
function onFirstView(el: HTMLElement, destroyRef: DestroyRef, fn: () => void, threshold = 0.3): void {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        fn();
        io.disconnect();
      }
    },
    { threshold },
  );
  io.observe(el);
  destroyRef.onDestroy(() => io.disconnect());
}

/** Animates a number from 0 to `appCountUp` when it enters the viewport. */
@Directive({ selector: '[appCountUp]', host: { '[textContent]': 'shown()' } })
export class CountUp {
  readonly target = input.required<number>({ alias: 'appCountUp' });
  protected readonly shown = signal(0);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() =>
      onFirstView(el, destroyRef, () => {
        const end = this.target();
        if (reducedMotion()) return this.shown.set(end);
        const start = performance.now();
        const duration = 1400;
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          this.shown.set(Math.round(end * (1 - Math.pow(1 - t, 4))));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }),
    );
  }
}

/** Tilts the host in 3D toward the pointer and exposes --mx/--my for a glare highlight. */
@Directive({
  selector: '[appTilt]',
  host: { '(pointermove)': 'move($event)', '(pointerleave)': 'reset()' },
})
export class Tilt {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected move(e: PointerEvent): void {
    if (!finePointer() || reducedMotion()) return;
    const r = this.el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    this.el.style.setProperty('--rx', `${(0.5 - y) * 10}deg`);
    this.el.style.setProperty('--ry', `${(x - 0.5) * 12}deg`);
    this.el.style.setProperty('--mx', `${x * 100}%`);
    this.el.style.setProperty('--my', `${y * 100}%`);
  }

  protected reset(): void {
    this.el.style.setProperty('--rx', '0deg');
    this.el.style.setProperty('--ry', '0deg');
  }
}

/** Pulls the host slightly toward the pointer while it hovers. */
@Directive({
  selector: '[appMagnetic]',
  host: { '(pointermove)': 'move($event)', '(pointerleave)': 'reset()', style: 'transition: transform .4s cubic-bezier(.22,1,.36,1)' },
})
export class Magnetic {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected move(e: PointerEvent): void {
    if (!finePointer() || reducedMotion()) return;
    const r = this.el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    this.el.style.transform = `translate(${dx * 0.25}px, ${dy * 0.35}px)`;
  }

  protected reset(): void {
    this.el.style.transform = '';
  }
}
