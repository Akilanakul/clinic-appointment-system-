# Clinic Appointment System

This is a small RESTful API in TypeScript that powers a simplified clinic appointment system.

## Features

- Patients can book appointments.
- Clinicians can view their schedules.
- Admins can list upcoming appointments.

## Tech Stack

- **Backend:** Node.js, Express.js
- **Language:** TypeScript
- **Database:** SQLite
- **ORM:** Prisma
- **Validation:** Zod
- **Testing:** Jest, Supertest

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:
   ```sh
   git clone <repository-url>
   ```
2. Install the dependencies:
   ```sh
   npm install
   ```
3. Set up the database:
   ```sh
   npx prisma db push
   ```

### Running the application

```sh
npm start
```

The server will be running on `http://localhost:3000`.

### Running with Docker

This project includes an optimized multi-stage `Dockerfile` to build a small and secure production image.

#### With Docker Build

Build the Docker image:

```sh
docker build -t clinic-appointment-system .
```

Run the Docker container:

```sh
docker run -p 3000:3000 clinic-appointment-system
```

#### With Docker Compose

This project also includes a `docker-compose.yml` file for easy local development.

To run the application with Docker Compose, use the following command:

```sh
docker-compose up
```

### Running the tests

```sh
npm test
```

## API Endpoints

### Create an appointment

- **URL:** `/api/appointments`
- **Method:** `POST`
- **Body:**
  ```json
  {
    "patientId": "patient1",
    "clinicianId": "clinician1",
    "start": "2025-10-01T10:00:00.000Z",
    "end": "2025-10-01T11:00:00.000Z"
  }
  ```
- **Example:**
  ```sh
  curl -X POST http://localhost:3000/api/appointments -H "Content-Type: application/json" -d '{
    "patientId": "patient1",
    "clinicianId": "clinician1",
    "start": "2025-10-01T10:00:00.000Z",
    "end": "2025-10-01T11:00:00.000Z"
  }'
  ```

### List clinician’s upcoming appointments

- **URL:** `/api/clinicians/:id/appointments`
- **Method:** `GET`
- **Query Params:**
  - `from` (optional): ISO 8601 datetime string
  - `to` (optional): ISO 8601 datetime string
- **Example:**
  ```sh
  curl http://localhost:3000/api/clinicians/clinician1/appointments
  ```

### Admin: list all upcoming appointments

- **URL:** `/api/appointments`
- **Method:** `GET`
- **Query Params:**
  - `from` (optional): ISO 8601 datetime string
  - `to` (optional): ISO 8601 datetime string
  - `limit` (optional): number
  - `offset` (optional): number
- **Example:**
  ```sh
  curl http://localhost:3000/api/appointments
  ```

## Design Decisions

- **Framework:** Express.js was chosen for its simplicity and flexibility.
- **Database:** SQLite with Prisma was chosen for its ease of use and type safety.
- **Validation:** Zod was used for input validation to ensure data integrity.
- **Roles:** The API is designed with roles in mind, but no actual authentication or authorization is implemented. The `patientId` and `clinicianId` are passed in the request body, and the API assumes they are correct.
- **Error Handling:** The API uses meaningful HTTP status codes and sensible error messages.