import { Component, OnInit, ChangeDetectorRef, HostListener } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PhotoService } from '../../shared/services/photo.service';
import { Photo } from '../../shared/models/photo.interface';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css'
})
export class Gallery implements OnInit {
  photos: Photo[] = [];
  loading = true;
  activeCategory = 'all';
  selectedPhoto: Photo | null = null;

  categories = [
    { label: 'All', value: 'all' },
    { label: 'Nature', value: 'nature' },
    { label: 'Farm', value: 'farm' },
    { label: 'Portraits', value: 'portraits' },
    { label: 'Street', value: 'street' },
    { label: 'Architecture', value: 'architecture' },
    { label: 'Abstract', value: 'abstract' },
  ];

  constructor(
    private photoService: PhotoService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.activeCategory = params['category'] || 'all';
      this.loadPhotos();
    });
  }

  loadPhotos() {
    this.loading = true;
    const fetch = this.activeCategory === 'all'
      ? this.photoService.getPhotos()
      : this.photoService.getByCategory(this.activeCategory);

    fetch.then((photos: any) => {
      this.photos = photos;
      this.loading = false;
      this.cdr.detectChanges();
    }).catch((err: any) => {
      console.error('Error:', err);
      this.loading = false;
      this.cdr.detectChanges();
    });
  }

  openPhoto(photo: Photo) {
    this.selectedPhoto = photo;
    this.cdr.detectChanges();
  }

  closePhoto() {
    this.selectedPhoto = null;
    this.cdr.detectChanges();
  }

  filterByCategory(category: string) {
    this.activeCategory = category;
    if (category === 'all') {
      this.router.navigate(['/gallery']);
    } else {
      this.router.navigate(['/gallery', category]);
    }
  }

  @HostListener('document:keydown.escape', [])
  onEscape() {
    this.closePhoto();
  }

  skeletonCount() {
    return Array(9).fill(0);
  }

  isVideo(photo: Photo): boolean {
    return !!photo.videoUrl;
  }

  onVideoHover(event: MouseEvent, play: boolean) {
    const video = event.target as HTMLVideoElement;
    if (play) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }
}
