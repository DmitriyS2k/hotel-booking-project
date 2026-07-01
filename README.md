# 🏔️ Hotel Girske Povitria

A pet project for booking rooms at a countryside hotel in Yaremche. Guests can browse the apartment catalog, open a room's detail page, and book it; the admin can track hotel occupancy and release bookings.

## Features

**Guest (unauthenticated user)**

- Home page: hotel photo carousel, gallery, address
- Room catalog: cards with photo, capacity, air conditioning/balcony availability, price, and status
- Individual room page with detailed description
- "About Us" page
- Sign up and sign in by name/password

**Authenticated user**

- Book an available room from the catalog or the room's detail page
- "My Bookings" section — a list of rooms booked by the user

**Admin** (`is_admin` flag on the user)

- Admin panel: circular indicator of hotel occupancy (how many rooms are booked)
- Grid of all rooms with color-coded status (booked/free) and the ability to release the booking on a selected room

The `/admin-panel` and `/my-books` routes are protected — without a session they redirect to `/signin`, and `/admin-panel` additionally checks `is_admin`.

## Tech Stack

| Area               | Technology                                                    |
| ------------------ | --------------------------------------------------------------- |
| UI library          | React 18                                                      |
| Routing             | React Router 6                                                |
| Components/design   | MUI 5 (custom theme, Manrope font)                             |
| Data/backend        | Supabase (Postgres + PostgREST via `@supabase/supabase-js`)   |
| Server requests     | TanStack Query 5 (caching, invalidation, mutations)             |
| Local state         | Zustand + `persist` (session in localStorage)                  |
| Forms & validation  | Formik + Yup                                                   |
| Carousel            | react-responsive-carousel                                      |
| Build tool          | Create React App (react-scripts 5)                             |

## Project Structure

Feature-sliced approach: from general to specific, each layer only knows about the layers below it.

## Data Model (Supabase)

- **users** — accounts (name, phone, password, admin flag)
- **apartments** — hotel rooms (photo, number, price, capacity, amenities, booking status, who booked it)
- **home_images** — photos for the gallery on the home page

## Quick Start

```bash
npm install
cp .env.example .env   # then fill in your Supabase keys
npm start
```

## Available npm Commands

| Command         | What it does                    |
| ---------------- | -------------------------------- |
| `npm start`      | Runs in development mode        |
| `npm run build`  | Production build into `build`   |
| `npm test`       | Runs tests (CRA test runner)    |

## Known Limitations

This is a pet project, so:

- User passwords are stored in plain text in the `users` table — a real production setup would need hashing and proper authentication (e.g., Supabase Auth).
- RLS policies are as permissive as possible (public select/insert/update), since there's no server-side session to distinguish user roles.
