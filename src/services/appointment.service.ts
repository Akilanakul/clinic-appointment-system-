import prisma from '../db';

export const createAppointment = async (data: {
  patientId: string;
  clinicianId: string;
  start: Date;
  end: Date;
}) => {
  // Check for overlapping appointments
  const overlappingAppointments = await prisma.appointment.findMany({
    where: {
      clinicianId: data.clinicianId,
      OR: [
        {
          start: { lt: data.end },
          end: { gt: data.start },
        },
      ],
    },
  });

  if (overlappingAppointments.length > 0) {
    throw new Error('Overlapping appointment');
  }

  // aouto-create patient and clinician if they don't exist
  await prisma.patient.upsert({
    where: { id: data.patientId },
    update: {},
    create: { id: data.patientId, name: 'New Patient' },
  });

  await prisma.clinician.upsert({
    where: { id: data.clinicianId },
    update: {},
    create: { id: data.clinicianId, name: 'New Clinician' },
  });


  const appointment = await prisma.appointment.create({
    data,
  });

  return appointment;
};

export const getClinicianAppointments = async (
  clinicianId: string,
  from?: Date,
  to?: Date
) => {
  const where: any = { clinicianId };
  if (from) {
    where.start = { gte: from };
  }
  if (to) {
    where.end = { lte: to };
  }

  const appointments = await prisma.appointment.findMany({ where });
  return appointments;
};

export const getAllAppointments = async (
  from?: Date,
  to?: Date,
  limit?: number,
  offset?: number
) => {
  const where: any = {};
  if (from) {
    where.start = { gte: from };
  }
  if (to) {
    where.end = { lte: to };
  }

  const appointments = await prisma.appointment.findMany({
    where,
    take: limit,
    skip: offset,
  });
  return appointments;
};