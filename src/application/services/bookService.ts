import { Book } from '../../domain/entities/book';
import {
  BookRepository,
  CreateBookData,
  UpdateBookData,
} from '../../domain/repositories/bookRepository';
import { HttpError } from '../../shared/errors/httpError';

export interface DiscountedPriceResult {
  genre: string;
  discount_percentage: number;
  total_discounted_price: number;
}

export class BookService {
  constructor(private readonly bookRepository: BookRepository) {}

  createBook(bookData: CreateBookData): Book {
    return this.bookRepository.create(bookData);
  }

  getBooks(genre?: string): Book[] {
    return this.bookRepository.findAll(genre);
  }

  getBookById(id: number): Book {
    const book = this.bookRepository.findById(id);

    if (!book) {
      throw new HttpError(404, `Book with id ${id} not found.`);
    }

    return book;
  }

  updateBook(id: number, updates: UpdateBookData): Book {
    const updatedBook = this.bookRepository.update(id, updates);

    if (!updatedBook) {
      throw new HttpError(404, `Book with id ${id} not found.`);
    }

    return updatedBook;
  }

  deleteBook(id: number): void {
    const wasDeleted = this.bookRepository.delete(id);

    if (!wasDeleted) {
      throw new HttpError(404, `Book with id ${id} not found.`);
    }
  }

  calculateDiscountedPriceByGenre(genre: string, discountPercentage: number): DiscountedPriceResult {
    const books = this.bookRepository.findAll(genre);
    const totalOriginalPrice = books.reduce((sum, book) => sum + book.price, 0);
    const totalDiscountedPrice = this.roundToTwo(
      totalOriginalPrice * (1 - discountPercentage / 100),
    );

    return {
      genre,
      discount_percentage: discountPercentage,
      total_discounted_price: totalDiscountedPrice,
    };
  }

  private roundToTwo(value: number): number {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  }
}