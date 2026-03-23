import { BookService } from '../src/application/services/bookService';
import { InMemoryBookRepository } from '../src/infrastructure/repositories/inMemoryBookRepository';

describe('BookService.calculateDiscountedPriceByGenre', () => {
  it('calculates the total discounted price for a matching genre', () => {
    const repository = new InMemoryBookRepository([
      {
        id: 1,
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        genre: 'Fiction',
        price: 50,
      },
      {
        id: 2,
        title: '1984',
        author: 'George Orwell',
        genre: 'Fiction',
        price: 75,
      },
      {
        id: 3,
        title: 'Sapiens',
        author: 'Yuval Noah Harari',
        genre: 'History',
        price: 90,
      },
    ]);
    const service = new BookService(repository);

    const result = service.calculateDiscountedPriceByGenre('Fiction', 10);

    expect(result).toEqual({
      genre: 'Fiction',
      discount_percentage: 10,
      total_discounted_price: 112.5,
    });
  });

  it('returns zero when no books match the requested genre', () => {
    const repository = new InMemoryBookRepository([
      {
        id: 1,
        title: 'Clean Code',
        author: 'Robert C. Martin',
        genre: 'Programming',
        price: 45,
      },
    ]);
    const service = new BookService(repository);

    const result = service.calculateDiscountedPriceByGenre('Fiction', 10);

    expect(result.total_discounted_price).toBe(0);
  });

  it('rounds the discounted total to two decimal places', () => {
    const repository = new InMemoryBookRepository([
      {
        id: 1,
        title: 'Book A',
        author: 'Author A',
        genre: 'Science',
        price: 19.99,
      },
      {
        id: 2,
        title: 'Book B',
        author: 'Author B',
        genre: 'Science',
        price: 10,
      },
    ]);
    const service = new BookService(repository);

    const result = service.calculateDiscountedPriceByGenre('Science', 15);

    expect(result.total_discounted_price).toBe(25.49);
  });
});