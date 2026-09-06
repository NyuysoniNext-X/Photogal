import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import {NavigationEnd, Router, RouterOutlet} from '@angular/router';
import { Sidebar } from './core/sidebar/sidebar';

@Component({
  imports: [RouterOutlet, Sidebar, CommonModule],
  selector: 'app-root',
  standalone: true,
  styleUrl: './app.css',
  templateUrl: './app.html',
})

export class App {
  showSidebar = signal(false);

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.showSidebar.set(event.url !== '/');
    });
  }
}
