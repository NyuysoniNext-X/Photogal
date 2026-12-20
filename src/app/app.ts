import { Component, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import {NavigationEnd, Router, RouterOutlet} from '@angular/router';
import { Sidebar } from './core/sidebar/sidebar';
import { BackToTop } from './shared/components/back-to-top/back-to-top';

@Component({
  imports: [RouterOutlet, Sidebar, CommonModule, BackToTop],
  selector: 'app-root',
  standalone: true,
  styleUrl: './app.css',
  templateUrl: './app.html',
})

export class App {
  showSidebar = signal(false);
  mobileMenuOpen = signal(false);
  isMobile = signal(window.innerWidth < 768);

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.showSidebar.set(event.url !== '/');
      this.mobileMenuOpen.set(false);
    });
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isMobile.set(event.target.innerWidth < 768);
    if (!this.isMobile()) {
      this.mobileMenuOpen.set(false);
    }
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update(v => !v);
  }
}
