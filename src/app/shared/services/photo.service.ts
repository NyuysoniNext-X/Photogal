import { Injectable } from '@angular/core';
import { sanityClient} from '../../core/sanity.client';

@Injectable({ providedIn: 'root' })
export class PhotoService {

  // Get all photos/videos
  getPhotos() {
    return sanityClient.fetch(`
      *[_type == "photo"] | order(_createdAt desc) {
        _id,
        title,
        caption,
        category,
        featured,
        dateTaken,
        "imageUrl": image.asset->url,
        "videoUrl": video.asset->url
      }
    `);
  }

  // Get media by category
  getByCategory(category: string) {
    return sanityClient.fetch(`
      *[_type == "photo" && category == $category] | order(_createdAt desc) {
        _id,
        title,
        caption,
        category,
        featured,
        dateTaken,
        "imageUrl": image.asset->url,
        "videoUrl": video.asset->url
      }
    `, { category });
  }

  // Get featured media for homepage
  getFeatured() {
    return sanityClient.fetch(`
      *[_type == "photo" && featured == true] | order(_createdAt desc) {
        _id,
        title,
        caption,
        category,
        featured,
        dateTaken,
        "imageUrl": image.asset->url,
        "videoUrl": video.asset->url
      }
    `);
  }
}
