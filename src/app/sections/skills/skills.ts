import {
  Component,
  ViewChild,
  AfterViewInit,
  ElementRef,
  ChangeDetectorRef,
  NgZone,
  Inject,
  PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

type Skill = {
  name: string;
  color: string;
  icon: string;
};

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills implements AfterViewInit {

  @ViewChild('skillsSection') skillsSection!: ElementRef;

  isVisible = false;

  skills: Skill[] = [
    { name: 'HTML', color: '#f97316', icon: 'fab fa-html5' },
    { name: 'CSS', color: '#2563eb', icon: 'fab fa-css3-alt' },
    { name: 'JavaScript', color: '#eab308', icon: 'fab fa-js-square' },
    { name: 'JAVA', color: '#5382a1', icon: 'fab fa-java' },
    { name: 'Advance JAVA', color: '#007396', icon: 'fab fa-java' },
    { name: 'React', color: '#06b6d4', icon: 'fab fa-react' },
    { name: 'Angular', color: '#dd0031', icon: 'fab fa-angular' },
    { name: 'Spring', color: '#6db33f', icon: 'fas fa-leaf' },
    { name: 'Hibernate', color: '#59666c', icon: 'fas fa-cogs' },
    { name: 'MySQL', color: '#0ea5e9', icon: 'fas fa-database' },
    { name: 'GitHub', color: '#f1502f', icon: 'fab fa-github' },
    { name: 'Springboot', color: '#6db33f', icon: 'fas fa-rocket' }
  ];

  constructor(
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngAfterViewInit(): void {

    // Prevent SSR error
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.ngZone.runOutsideAngular(() => {

      const observer = new IntersectionObserver(
        ([entry]) => {

          if (entry.isIntersecting) {

            this.ngZone.run(() => {

              this.isVisible = true;

              this.cdr.markForCheck();

            });

            observer.disconnect();

          }

        },
        {
          threshold: 0.2
        }
      );

      if (this.skillsSection) {
        observer.observe(this.skillsSection.nativeElement);
      }

    });

  }

}