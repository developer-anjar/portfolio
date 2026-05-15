import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {

  experienceCounter = 0;
  projectsCounter = 0;

  ngOnInit(): void {
    // Trigger counters when component loads
    setTimeout(() => {
      this.animateCounter('experienceCounter', 1, 1500);
      this.animateCounter('projectsCounter', 10, 1500);
    }, 500);
  }

  animateCounter(property: 'experienceCounter' | 'projectsCounter', targetValue: number, duration: number): void {
    const startValue = 0;
    const startTime = Date.now();

    const animate = () => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const currentValue = Math.floor(startValue + (targetValue - startValue) * progress);

      this[property] = currentValue;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        this[property] = targetValue;
      }
    };

    animate();
  }

}
