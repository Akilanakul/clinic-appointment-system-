import request from 'supertest';
import app from '../src/app';
import prisma from '../src/db';

describe('Appointments API', () => {
  beforeAll(async () => {
    await prisma.appointment.deleteMany({});
    await prisma.patient.deleteMany({});
    await prisma.clinician.deleteMany({});
  });

  it('should create an appointment', async () => {
    const res = await request(app)
      .post('/api/appointments')
      .send({
        patientId: 'patient1',
        clinicianId: 'clinician1',
        start: '2025-10-01T10:00:00.000Z',
        end: '2025-10-01T11:00:00.000Z',
      });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
  });

  it('should not create an overlapping appointment', async () => {
    const res = await request(app)
      .post('/api/appointments')
      .send({
        patientId: 'patient2',
        clinicianId: 'clinician1',
        start: '2025-10-01T10:30:00.000Z',
        end: '2025-10-01T11:30:00.000Z',
      });
    expect(res.statusCode).toEqual(409);
  });

  it('should get a clinician\'s appointments', async () => {
    const res = await request(app).get('/api/clinicians/clinician1/appointments');
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBe(1);
  });

  it('should get all appointments', async () => {
    // Create another appointment for a different clinician
    await request(app)
      .post('/api/appointments')
      .send({
        patientId: 'patient3',
        clinicianId: 'clinician2',
        start: '2025-10-02T10:00:00.000Z',
        end: '2025-10-02T11:00:00.000Z',
      });

    const res = await request(app).get('/api/appointments');
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBe(2);
  });

  it('should filter appointments by date', async () => {
    const res = await request(app).get('/api/appointments?from=2025-10-02T00:00:00.000Z');
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBe(1);
  });
});
