import { NextFunction, Request, Response } from 'express';
import { HttpError } from '../../shared/errors/httpError';

export function errorHandler(
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (error instanceof HttpError) {
    res.status(error.statusCode).json({
      message: error.message,
    });

    return;
  }

  res.status(500).json({
    message: 'An unexpected error occurred.',
  });
}