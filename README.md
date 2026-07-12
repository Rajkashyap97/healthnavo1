# HealthNavo

A full front-end for **HealthNavo** — a doctor consultation / medicine / lab test platform,
built with **Next.js (Pages Router)**, **React**, and **Tailwind CSS**.

## What's included

- Sticky header with mega-menu dropdowns, global search, and a secondary sticky nav
  (Home | Doctors | Medicines | Lab Tests | Insurance | My Health)
- Home page: hero banner + specialty tiles, "Ask HealthNavo" AI banner, health articles,
  "Find Doctors by City" grid, SEO specialities block with FAQ accordion
- `/specialties` — all specialities directory with search
- `/specialties/[slug]` — specialty detail page with a doctor list, city/sort/availability filters
- `/doctors/[city]` — city-based doctor listing with speciality filter + pagination (`?page=`)
- `/book/[doctorId]` — 3-step booking flow: choose slot → payment → confirmation (with 7-day
  follow-up messaging noted)
- `/blogs` and `/blogs/[slug]` — health articles with category filtering
- `/lab-tests`, `/insurance`, `/contact`, `/symptom-checker`, `/circle-membership`,
  `/hospitals-clinics` — supporting pages
- A mock login modal (phone number + OTP) wired to a shared React context
- Per-page `<title>`, meta description, and OG tags for SEO
- A signature "folder-tab" card design — a colour-coded tab on every card, echoing the
  colour-coded patient files used in real clinics — carried across specialities, doctors,
  articles, and lab tests

All doctor and booking data is deterministically generated mock data (see `data/doctors.js`),
so the same doctor ID always resolves to the same doctor — useful for demos and can be swapped
for a real API later.

## Getting started

This project needs to be run on your own machine (or any host with internet access), since
package installation requires network access that isn't available in this sandbox.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
healthnavo/
├─ pages/               # routes (Next.js Pages Router)
│  ├─ index.js          # home page
│  ├─ specialties/
│  ├─ doctors/[city].js
│  ├─ blogs/
│  ├─ book/[doctorId].js
│  ├─ lab-tests.js, insurance.js, contact.js, symptom-checker.js, ...
├─ components/          # Header, Footer, Hero, DoctorCard, SearchBar, LoginModal, ...
├─ data/                # mock specialties, cities, doctors (generator), blogs
├─ contexts/            # AppContext (login modal state)
├─ styles/globals.css   # Tailwind + the folder-tab signature style
└─ tailwind.config.js   # brand palette & fonts
```

## Next steps for a production build

- Swap `data/doctors.js` for a real API/database and remove the seeded mock generator
- Wire the login modal to real OTP delivery (e.g. via an SMS provider)
- Wire the booking flow's payment step to a real payment gateway
- Add authentication-gated "My Health" dashboard for appointment history and reports
