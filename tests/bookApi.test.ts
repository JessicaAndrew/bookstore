import request from 'supertest';
import { createApp } from '../src/app';

describe('Book API validation and error handling', () => {
  it('returns 400 when creating a book with an invalid payload', async () => {
    const app = createApp();

    const response = await request(app)
      .post('/books')
      .send({
        title: '',
        author: 'George Orwell',
        genre: 'Fiction',
        price: -10,
      });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      message: 'title must be a non-empty string.',
    });
  });

  it('returns 400 when the book id is invalid', async () => {
    const app = createApp();

    const response = await request(app).get('/books/abc');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      message: 'Book id must be a positive integer.',
    });
  });

  it('returns 404 when a book does not exist', async () => {
    const app = createApp();

    const response = await request(app).get('/books/999');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      message: 'Book with id 999 not found.',
    });
  });

  it('returns 400 when the discount percentage is outside the valid range', async () => {
    const app = createApp();

    const response = await request(app).get(
      '/books/discounted-price?genre=Fiction&discount=150',
    );

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      message: 'discount must be a number between 0 and 100.',
    });
  });

  it('returns 404 for unknown routes', async () => {
    const app = createApp();

    const response = await request(app).get('/unknown-route');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      message: 'Route not found.',
    });
  });
});