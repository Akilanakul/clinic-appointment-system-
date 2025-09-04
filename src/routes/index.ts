import { Router } from 'express';
import * as appointmentController from '../controllers/appointment.controller';
import { validate } from '../middleware/validate';
import {
  createAppointmentSchema,
  listAppointmentsSchema,
  listClinicianAppointmentsSchema,
} from '../validation/appointment.validation';

const router = Router();

router.post(
  '/appointments',
  validate(createAppointmentSchema),
  appointmentController.createAppointment
);

router.get(
  '/appointments',
  validate(listAppointmentsSchema),
  appointmentController.getAllAppointments
);

router.get(
  '/clinicians/:id/appointments',
  validate(listClinicianAppointmentsSchema),
  appointmentController.getClinicianAppointments
);

export default router;