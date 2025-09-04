import { Request, Response, NextFunction } from 'express';
import * as appointmentService from '../services/appointment.service';

export const createAppointment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { patientId, clinicianId, start, end } = req.body;
    const appointment = await appointmentService.createAppointment({
      patientId,
      clinicianId,
      start: new Date(start),
      end: new Date(end),
    });
    res.status(201).json(appointment);
  } catch (error) {
    next(error);
  }
};

export const getClinicianAppointments = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { from, to } = req.query;

    const appointments = await appointmentService.getClinicianAppointments(
      id,
      from ? new Date(from as string) : undefined,
      to ? new Date(to as string) : undefined
    );
    res.status(200).json(appointments);
  } catch (error) {
    next(error);
  }
};

export const getAllAppointments = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { from, to, limit, offset } = req.query;

    const appointments = await appointmentService.getAllAppointments(
      from ? new Date(from as string) : undefined,
      to ? new Date(to as string) : undefined,
      limit ? parseInt(limit as string) : undefined,
      offset ? parseInt(offset as string) : undefined
    );
    res.status(200).json(appointments);
  } catch (error) {
    next(error);
  }
};
