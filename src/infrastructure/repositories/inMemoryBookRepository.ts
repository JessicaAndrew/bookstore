import { Book } from '../../domain/entities/book';
import {
  BookRepository,
  CreateBookData,
  UpdateBookData,
} from '../../domain/repositories/bookRepository';

export class InMemoryBookRepository implements BookRepository {
  private books: Book[];

  private nextId: number;

  constructor(initialBooks: Book[] = []) {
    this.books = [...initialBooks];
    this.nextId = initialBooks.length > 0
      ? Math.max(...initialBooks.map((book) => book.id)) + 1
      : 1;
  }

  create(book: CreateBookData): Book {
    const newBook: Book = {
      id: this.nextId++,
      ...book,
    };

    this.books.push(newBook);

    return newBook;
  }

  findAll(genre?: string): Book[] {
    if (!genre) {
      return [...this.books];
    }

    const normalizedGenre = genre.trim().toLowerCase();

    return this.books.filter((book) => book.genre.trim().toLowerCase() === normalizedGenre);
  }

  findById(id: number): Book | undefined {
    return this.books.find((book) => book.id === id);
  }

  update(id: number, updates: UpdateBookData): Book | undefined {
    const existingBook = this.findById(id);

    if (!existingBook) {
      return undefined;
    }

    Object.assign(existingBook, updates);

    return existingBook;
  }

  delete(id: number): boolean {
    const originalLength = this.books.length;
    this.books = this.books.filter((book) => book.id !== id);

    return this.books.length < originalLength;
  }
}