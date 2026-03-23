import { Router } from 'express';
import { BookController } from '../controllers/bookController';

export function createBookRouter(bookController: BookController): Router {
  const router = Router();

  router.get('/', bookController.getBooks);
  router.get('/discounted-price', bookController.getDiscountedPriceByGenre);
  router.get('/:id', bookController.getBookById);
  router.post('/', bookController.createBook);
  router.put('/:id', bookController.updateBook);
  router.delete('/:id', bookController.deleteBook);

  return router;
}