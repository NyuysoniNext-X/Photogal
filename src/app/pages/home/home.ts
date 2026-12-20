import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PhotoService } from '../../shared/services/photo.service';
import { Photo } from '../../shared/models/photo.interface';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  featured: Photo[] = [];
  loading = true;

  constructor(
    private photoService: PhotoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.photoService.getFeatured().then((photos: any) => {
      this.featured = photos;
      this.loading = false;
      this.cdr.detectChanges();
    }).catch((err: any) => {
      console.error('Error:', err);
      this.loading = false;
      this.cdr.detectChanges();
    });
  }

  skeletonCount() {
    return Array(3).fill(0);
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
