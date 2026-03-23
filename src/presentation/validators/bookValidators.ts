import { Request } from 'express';
import {
  CreateBookData,
  UpdateBookData,
} from '../../domain/repositories/bookRepository';
import { HttpError } from '../../shared/errors/httpError';

interface DiscountQuery {
  genre: string;
  discount: number;
}

export function validateBookId(idParam: unknown): number {
  if (typeof idParam !== 'string') {
    throw new HttpError(400, 'Book id must be a positive integer.');
  }

  const id = Number(idParam);

  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, 'Book id must be a positive integer.');
  }

  return id;
}

export function validateCreateBookPayload(body: Request['body']): CreateBookData {
  const payload: CreateBookData = {
    title: validateNonEmptyString(body.title, 'title'),
    author: validateNonEmptyString(body.author, 'author'),
    genre: validateNonEmptyString(body.genre, 'genre'),
    price: validatePositiveNumber(body.price, 'price'),
  };

  if (body.publishedYear !== undefined) {
    payload.publishedYear = validateInteger(body.publishedYear, 'publishedYear');
  }

  if (body.inStock !== undefined) {
    payload.inStock = validateBoolean(body.inStock, 'inStock');
  }

  return payload;
}

export function validateUpdateBookPayload(body: Request['body']): UpdateBookData {
  const payload: UpdateBookData = {};

  if (body.title !== undefined) {
    payload.title = validateNonEmptyString(body.title, 'title');
  }

  if (body.author !== undefined) {
    payload.author = validateNonEmptyString(body.author, 'author');
  }

  if (body.genre !== undefined) {
    payload.genre = validateNonEmptyString(body.genre, 'genre');
  }

  if (body.price !== undefined) {
    payload.price = validatePositiveNumber(body.price, 'price');
  }

  if (body.publishedYear !== undefined) {
    payload.publishedYear = validateInteger(body.publishedYear, 'publishedYear');
  }

  if (body.inStock !== undefined) {
    payload.inStock = validateBoolean(body.inStock, 'inStock');
  }

  if (Object.keys(payload).length === 0) {
    throw new HttpError(400, 'At least one field must be provided for update.');
  }

  return payload;
}

export function validateBookListGenreQuery(query: Request['query']): string | undefined {
  if (query.genre === undefined) {
    return undefined;
  }

  return validateNonEmptyString(query.genre, 'genre');
}

export function validateDiscountQuery(query: Request['query']): DiscountQuery {
  return {
    genre: validateNonEmptyString(query.genre, 'genre'),
    discount: validateDiscountPercentage(query.discount),
  };
}

function validateNonEmptyString(value: unknown, fieldName: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new HttpError(400, `${fieldName} must be a non-empty string.`);
  }

  return value.trim();
}

function validatePositiveNumber(value: unknown, fieldName: string): number {
  const parsedValue = Number(value);

  if (!Number.isFinite(parsedValue) || parsedValue < 0) {
    throw new HttpError(400, `${fieldName} must be a valid non-negative number.`);
  }

  return parsedValue;
}

function validateInteger(value: unknown, fieldName: string): number {
  const parsedValue = Number(value);

  if (!Number.isInteger(parsedValue)) {
    throw new HttpError(400, `${fieldName} must be a valid integer.`);
  }

  return parsedValue;
}

function validateBoolean(value: unknown, fieldName: string): boolean {
  if (typeof value !== 'boolean') {
    throw new HttpError(400, `${fieldName} must be a boolean.`);
  }

  return value;
}

function validateDiscountPercentage(value: unknown): number {
  const parsedValue = Number(value);

  if (!Number.isFinite(parsedValue) || parsedValue < 0 || parsedValue > 100) {
    throw new HttpError(400, 'discount must be a number between 0 and 100.');
  }

  return parsedValue;
}