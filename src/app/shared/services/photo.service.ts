import { Injectable } from '@angular/core';
import { sanityClient} from '../../core/sanity.client';

@Injectable({ providedIn: 'root' })
export class PhotoService {

  // Get all photos
  getPhotos() {
    return sanityClient.fetch(`
      *[_type == "photo"] | order(_createdAt desc) {
        _id,
        title,
        caption,
        category,
        featured,
        dateTaken,
        "imageUrl": image.asset->url
      }
    `);
  }

  // Get photos by category
  getByCategory(category: string) {
    return sanityClient.fetch(`
      *[_type == "photo" && category == $category] | order(_createdAt desc) {
        _id,
        title,
        caption,
        category,
        featured,
        dateTaken,
        "imageUrl": image.asset->url
      }
    `, { category });
  }

  // Get featured photos for homepage
  getFeatured() {
    return sanityClient.fetch(`
      *[_type == "photo" && featured == true] | order(_createdAt desc) {
        _id,
        title,
        caption,
        category,
        "imageUrl": image.asset->url
      }
    `);
  }
}
