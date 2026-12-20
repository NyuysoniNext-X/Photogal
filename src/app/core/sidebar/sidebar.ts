import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import {
  heroHome,
  heroPhoto,
  heroUser,
  heroSquares2x2,
} from '@ng-icons/heroicons/outline';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule, NgIconComponent],
  viewProviders: [provideIcons({
    heroHome,
    heroPhoto,
    heroUser,
    heroSquares2x2,
  })],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  @Input() mobile = false;
  @Output() close = new EventEmitter<void>();

  mainLinks = [
    { label: 'Home', icon: 'heroHome', path: '/', exact: true },
    { label: 'Gallery', icon: 'heroPhoto', path: '/gallery', exact: false },
    { label: 'About', icon: 'heroUser', path: '/about', exact: false },
  ];

  categories = [
    { label: 'Nature', icon: 'heroSquares2x2', path: '/gallery/nature' },
    { label: 'Farm', icon: 'heroSquares2x2', path: '/gallery/farm' },
    { label: 'Portraits', icon: 'heroSquares2x2', path: '/gallery/portraits' },
    { label: 'Street', icon: 'heroSquares2x2', path: '/gallery/street' },
    { label: 'Architecture', icon: 'heroSquares2x2', path: '/gallery/architecture' },
    { label: 'Abstract', icon: 'heroSquares2x2', path: '/gallery/abstract' },
  ];

  onLinkClick() {
    this.close.emit();
  }
}
