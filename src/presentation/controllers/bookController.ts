import { Request, Response } from 'express';
import { BookService } from '../../application/services/bookService';
import {
  validateBookId,
  validateBookListGenreQuery,
  validateCreateBookPayload,
  validateDiscountQuery,
  validateUpdateBookPayload,
} from '../validators/bookValidators';

export class BookController {
  constructor(private readonly bookService: BookService) {}

  createBook = (req: Request, res: Response): void => {
    const payload = validateCreateBookPayload(req.body);
    const createdBook = this.bookService.createBook(payload);

    res.status(201).json(createdBook);
  };

  getBooks = (req: Request, res: Response): void => {
    const genre = validateBookListGenreQuery(req.query);
    const books = this.bookService.getBooks(genre);

    res.status(200).json(books);
  };

  getBookById = (req: Request, res: Response): void => {
    const bookId = validateBookId(req.params.id);
    const book = this.bookService.getBookById(bookId);

    res.status(200).json(book);
  };

  updateBook = (req: Request, res: Response): void => {
    const bookId = validateBookId(req.params.id);
    const payload = validateUpdateBookPayload(req.body);
    const updatedBook = this.bookService.updateBook(bookId, payload);

    res.status(200).json(updatedBook);
  };

  deleteBook = (req: Request, res: Response): void => {
    const bookId = validateBookId(req.params.id);
    this.bookService.deleteBook(bookId);

    res.status(204).send();
  };

  getDiscountedPriceByGenre = (req: Request, res: Response): void => {
    const { genre, discount } = validateDiscountQuery(req.query);
    const result = this.bookService.calculateDiscountedPriceByGenre(genre, discount);

    res.status(200).json(result);
  };
}