import { z } from 'zod';

export const createAppointmentSchema = z.object({
  body: z.object({
    patientId: z.string(),
    clinicianId: z.string(),
    start: z.string().datetime(),
    end: z.string().datetime(),
  }).refine((data) => new Date(data.start) < new Date(data.end), {
    message: 'Start date must be before end date',
    path: ['start', 'end'],
  }),
});

export const listAppointmentsSchema = z.object({
  query: z.object({
    from: z.string().datetime().optional(),
    to: z.string().datetime().optional(),
    limit: z.string().optional(),
    offset: z.string().optional(),
  }),
});

export const listClinicianAppointmentsSchema = z.object({
  params: z.object({
    id: z.string(),
  }),
  query: z.object({
    from: z.string().datetime().optional(),
    to: z.string().datetime().optional(),
  }),
});