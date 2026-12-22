import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { About } from './sections/about';
import { Certificates } from './sections/certificates';
import { Contact } from './sections/contact';
import { Experience } from './sections/experience';
import { Hero } from './sections/hero';
import { Work } from './sections/work';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Hero, About, Experience, Work, Certificates, Contact],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly nav = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'work', label: 'Work' },
    { id: 'certificates', label: 'Certificates' },
  ];
  protected readonly active = signal('');
  protected readonly progress = signal(0);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        this.progress.set(max > 0 ? scrollY / max : 0);
      };
      addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      const spy = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && this.active.set(e.target.id)),
        { rootMargin: '-40% 0px -55% 0px' },
      );
      document.querySelectorAll('section[id]').forEach((s) => spy.observe(s));

      destroyRef.onDestroy(() => {
        removeEventListener('scroll', onScroll);
        spy.disconnect();
      });
    });
  }
}
