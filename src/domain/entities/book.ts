export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  price: number;
  publishedYear?: number;
  inStock?: boolean;
}