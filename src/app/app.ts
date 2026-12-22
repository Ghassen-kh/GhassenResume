import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { profile } from './data/profile';
import { Certificates } from './sections/certificates';
import { Contact } from './sections/contact';
import { Experience } from './sections/experience';
import { Hero } from './sections/hero';
import { Skills } from './sections/skills';
import { Work } from './sections/work';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Hero, Experience, Work, Skills, Certificates, Contact],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly name = profile.name;
  protected readonly nav = [
    { id: 'experience', label: 'Experience' },
    { id: 'work', label: 'Work' },
    { id: 'skills', label: 'Skills' },
    { id: 'certificates', label: 'Certificates' },
  ];
  protected readonly active = signal('');
  protected readonly scrolled = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const onScroll = () => this.scrolled.set(scrollY > 16);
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
