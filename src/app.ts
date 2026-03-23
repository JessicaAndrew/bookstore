import express from 'express';
import { BookService } from './application/services/bookService';
import { InMemoryBookRepository } from './infrastructure/repositories/inMemoryBookRepository';
import { errorHandler } from './presentation/middleware/errorHandler';
import { notFoundHandler } from './presentation/middleware/notFoundHandler';
import { BookController } from './presentation/controllers/bookController';
import { createBookRouter } from './presentation/routes/bookRoutes';

export function createApp() {
  const app = express();
  const bookRepository = new InMemoryBookRepository();
  const bookService = new BookService(bookRepository);
  const bookController = new BookController(bookService);

  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.status(200).json({
      status: 'ok',
    });
  });

  app.use('/books', createBookRouter(bookController));
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}