import { Request, Response, NextFunction } from 'express';
import { Prisma } from '@prisma/client';

export const errorHandler = (
  err: any, 
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err.flatten) { 
    return res.status(400).json({
      message: 'Validation failed',
      errors: err.flatten().fieldErrors,
    });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      return res.status(409).json({ message: 'Appointment conflict' });
    }
  }

  if (err.message === 'Overlapping appointment') {
    return res.status(409).json({ message: err.message });
  }

  if (err.message === 'Patient not found' || err.message === 'Clinician not found') {
    return res.status(404).json({ message: err.message });
  }

  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error' });
};
