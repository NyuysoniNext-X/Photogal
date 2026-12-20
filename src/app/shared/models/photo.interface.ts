export interface Photo {
  _id: string;
  title: string;
  caption?: string;
  category: 'nature' | 'farm' | 'portraits' | 'street' | 'architecture' | 'abstract';
  featured: boolean;
  dateTaken?: string;
  imageUrl?: string;
  videoUrl?: string;
}
