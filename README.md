<<<<<<< HEAD
# RentNest — House Rental Website

A new React + TypeScript + Vite website with Tailwind CSS v4, Framer Motion and Lucide icons.

## Run on Windows (VS Code)

1. Extract this ZIP file.
2. Open the extracted `rentnest-house-rental` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the localhost URL shown in the terminal (usually http://localhost:5173).

To create a production build:

```bash
npm run build
```

## Project structure

- `src/components/ui/` — reusable UI components, including the listing-ready `PropertyCard` and editorial showcase.
- `src/App.tsx` — rental website, filters, cards, map section, property detail modal, visit-booking flow and owner dashboard.
- `src/index.css` — global styles and Tailwind import.
- `vite.config.ts` — Vite + React + Tailwind integration.

## shadcn/ui note

This project follows the common `src/components/ui` component organization and uses TypeScript + Tailwind. The showcase is a self-contained custom component; it does not require a shadcn provider. To initialize shadcn/ui later, run `npx shadcn@latest init` and keep the components directory set to `src/components/ui`.

## Important before publishing

- All nine property cards are **sample/demo listings**, not confirmed available rental houses.
- Images are illustrative stock photos, not photographs of actual houses at the supplied pin.
- The supplied Google Maps link resolves to a rental-house search near Yelahanka, Bengaluru. The embedded map is centered on the location in that search (13.1188089, 77.5719526); sample property listings remain unverified.
- WhatsApp enquiry opens a prefilled message but does not identify an owner phone number. Replace `https://wa.me/?text=` with `https://wa.me/91XXXXXXXXXX?text=` after you have the owner's permission and phone number.
- Admin and visit booking are front-end demos only. The booking form temporarily collects a visitor's name and phone number in page memory but does not send them to an owner. There is no login, database or permanent storage. Add authentication and a backend before using real customer information.

## Add real property data

Edit `initialProperties` in `src/App.tsx`. For each listing, provide the verified title, address/area, rent, deposit, BHK, bathroom count, furnishing status, real property photo URL and owner contact number.
=======
# iot-web
>>>>>>> 3b3c16e3a19608e86e7ed4b3f1f1a07b9e565b01
