import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { profile } from './data/profile';
import { Certificates } from './sections/certificates';
import { Contact } from './sections/contact';
import { Experience } from './sections/experience';
import { Hero } from './sections/hero';
import { Skills } from './sections/skills';
import { Work } from './sections/work';
import { Icon } from './ui/icon';
import { ThemeService } from './ui/theme';

interface NavItem {
  id: string;
  label: string;
}

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, Hero, Experience, Work, Skills, Certificates, Contact],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  host: { '(document:keydown.escape)': 'menuOpen.set(false)' },
})
export class App {
  protected readonly theme = inject(ThemeService);
  protected readonly name = profile.name;
  protected readonly nav: NavItem[] = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'work', label: 'Work' },
    { id: 'skills', label: 'Skills' },
    { id: 'certificates', label: 'Certificates' },
  ];
  protected readonly active = signal('');
  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const onScroll = () => this.scrolled.set(window.scrollY > 12);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      // Highlight the nav link of the section crossing the upper third of the viewport.
      const spy = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) this.active.set(entry.target.id);
          }
        },
        { rootMargin: '-30% 0px -65% 0px' },
      );
      document.querySelectorAll('section[id]').forEach((s) => spy.observe(s));

      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        spy.disconnect();
      });
    });
  }
}
