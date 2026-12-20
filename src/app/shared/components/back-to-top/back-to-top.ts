import { Component, HostListener, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NgIconComponent } from '@ng-icons/core';
import { heroChevronUp } from '@ng-icons/heroicons/outline';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  imports: [CommonModule, NgIconComponent],
  template: `
    @if (visible()) {
      <button class="back-to-top" (click)="scrollToTop()" aria-label="Scroll to top">
        <ng-icon name="heroChevronUp" size="20"></ng-icon>
      </button>
    }
  `,
  styles: `
    .back-to-top {
      position: fixed;
      right: 24px;
      bottom: 24px;
      width: 48px;
      height: 48px;
      background: var(--accent);
      color: #0a0a0a;
      border: none;
      border-radius: var(--radius);
      cursor: pointer;
      z-index: 200;
      opacity: 0;
      transform: translateY(20px);
      transition: opacity var(--transition-base), transform var(--transition-base),
        background var(--transition-fast), box-shadow var(--transition-fast);
      box-shadow: var(--shadow-md);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .back-to-top:hover {
      background: var(--accent-hover);
      transform: translateY(-2px);
      box-shadow: var(--shadow-lg);
    }

    .back-to-top:focus-visible {
      outline: 2px solid var(--text-primary);
      outline-offset: 2px;
    }
  `,
})
export class BackToTop {
  visible = signal(false);

  constructor() {
    effect(() => {
      // no-op effect to track signal reads if needed later
    });
  }

  @HostListener('window:scroll', [])
  onScroll() {
    this.visible.set(window.scrollY > 300);
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
