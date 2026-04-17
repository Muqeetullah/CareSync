# CareSync

CareSync is a patient registration and appointment management app built with Next.js, TypeScript, Tailwind CSS, and Appwrite. Patients can create an account, complete their registration details, request appointments, and view a success confirmation flow, while admins can review, schedule, and cancel appointments from a dashboard.

## Overview

This project uses the Next.js App Router and Appwrite server SDK to handle:

- Patient account creation
- Patient registration with profile and identification upload
- Appointment requests
- Admin appointment management
- SMS notifications through Appwrite Messaging

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- shadcn/ui
- Appwrite
- React Hook Form
- Zod
- TanStack Table

## Main Flows

### Patient flow

1. A patient starts on `/`
2. After account creation, they continue to `/patients/[userId]/register`
3. Once registered, they can request an appointment at `/patients/[userId]/new-appointment`
4. After submission, they land on `/patients/[userId]/new-appointment/success`

### Admin flow

1. From the home page, open `/?admin=true`
2. Enter the admin passkey
3. Review all appointments in `/admin`
4. Schedule or cancel appointments from the dashboard

## Project Structure

```text
app/
  admin/
  patients/[userId]/register/
  patients/[userId]/new-appointment/
components/
  forms/
  table/
  ui/
lib/
  actions/
  appwrite.config.ts
  validation.ts
constants/
public/
types/
```

## Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_ENDPOINT=https://cloud.appwrite.io/v1
PROJECT_ID=
API_KEY=
DATABASE_ID=
PATIENT_COLLECTION_ID=
DOCTOR_COLLECTION_ID=
APPOINTMENT_COLLECTION_ID=
NEXT_PUBLIC_BUCKET_ID=

NEXT_PUBLIC_ADMIN_PASSKEY=111111
```

Notes:

- `DOCTOR_COLLECTION_ID` is expected by the app config even if doctor data is currently also defined in local constants.
- `API_KEY` must be a server API key with access to the Appwrite services used by this app.
- SMS delivery depends on your Appwrite Messaging setup being configured correctly in Appwrite.

## Local Development

### Prerequisites

- Node.js 18 or newer
- npm
- An Appwrite project with the required database, collections, bucket, and messaging configuration

### Install

```bash
npm install
```

### Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

- `npm run dev` - start the local development server
- `npm run build` - create a production build
- `npm run start` - start the production server
- `npm run lint` - run the lint script configured in `package.json`

## Appwrite Setup Notes

To run the app successfully, make sure your Appwrite project includes:

- A database for patients and appointments
- A patient collection
- An appointment collection
- A storage bucket for uploaded identification documents
- Messaging/SMS configuration if you want appointment notifications

The server-side Appwrite client is configured in [lib/appwrite.config.ts](/Users/muqeetworkstation/Documents/GitHub/CareSync/lib/appwrite.config.ts).

## Key Files

- [app/page.tsx](/Users/muqeetworkstation/Documents/GitHub/CareSync/app/page.tsx) - landing page and admin entry
- [app/admin/page.tsx](/Users/muqeetworkstation/Documents/GitHub/CareSync/app/admin/page.tsx) - admin dashboard
- [components/forms/RegisterForm.tsx](/Users/muqeetworkstation/Documents/GitHub/CareSync/components/forms/RegisterForm.tsx) - patient registration form
- [components/forms/AppointmentForm.tsx](/Users/muqeetworkstation/Documents/GitHub/CareSync/components/forms/AppointmentForm.tsx) - create, schedule, and cancel appointment form logic
- [lib/actions/patient.actions.ts](/Users/muqeetworkstation/Documents/GitHub/CareSync/lib/actions/patient.actions.ts) - patient and user actions
- [lib/actions/appointment.actions.ts](/Users/muqeetworkstation/Documents/GitHub/CareSync/lib/actions/appointment.actions.ts) - appointment actions and SMS notifications

## Notes

- Admin access is gated on the client with `NEXT_PUBLIC_ADMIN_PASSKEY`.
- Uploaded identification files are stored in Appwrite Storage.
- Appointment counts on the admin dashboard are derived from appointment status values.
