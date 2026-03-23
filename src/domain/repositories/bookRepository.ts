import { Book } from '../entities/book';

export interface CreateBookData {
  title: string;
  author: string;
  genre: string;
  price: number;
  publishedYear?: number;
  inStock?: boolean;
}

export type UpdateBookData = Partial<CreateBookData>;

export interface BookRepository {
  create(book: CreateBookData): Book;
  findAll(genre?: string): Book[];
  findById(id: number): Book | undefined;
  update(id: number, updates: UpdateBookData): Book | undefined;
  delete(id: number): boolean;
}