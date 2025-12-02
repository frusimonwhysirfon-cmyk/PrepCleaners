PrepCleaners Website - Deployment & Integration Guide
----------------------------------------------------

This package contains a lightweight React (Vite) website for PrepCleaners.
Files are in:
  /public - static files (logo, index.html)
  /src - React source (App.jsx, main.jsx, styles.css)
  package.json - scripts for development & build

HOW TO RUN LOCALLY
------------------
1. Install Node.js (v18+) and npm.
2. In the project folder run:
   npm install
   npm run dev
3. Open the address shown by Vite (usually http://localhost:5173).

BUILD FOR PRODUCTION
--------------------
   npm run build
   npm run preview  # to test the build locally

DEPLOY TO VERCEL or NETLIFY (recommended)
------------------------------------------
Vercel:
  - Create a Vercel account and connect the Git repo (or drag & drop the folder).
  - Set framework to 'Vite' (or let Vercel auto-detect).
  - Environment: none required for static site.
  - Deploy — Vercel will provide a live URL.
Netlify:
  - Create a Netlify account and drag & drop the 'dist' folder after build or connect repo.
  - Set build command: npm run build, publish directory: dist
  - Deploy.

BOOKING FORM (EMAIL INTEGRATION)
-------------------------------
Option A — Formspree (no backend required)
  1. Create a form at https://formspree.io/ and note the form ID.
  2. Replace the placeholder FORM_ID in src/App.jsx form action with your form id.
  3. Formspree will email you new submissions.

Option B — Google Sheets (Zapier or Make)
  1. Use Zapier/Make to post Formspree or webhook submissions to a Google Sheet.
  2. This creates a simple admin spreadsheet for bookings.

OPTION: ADMIN DASHBOARD
-----------------------
- For a simple admin interface, you can set up a Google Form -> Google Sheets workflow.
- For a more advanced dashboard, you can use Firebase Firestore to store bookings and build a small admin React app to read them.

CONNECT WHATSAPP / PHONE
------------------------
- WhatsApp link already included: https://wa.me/13682994509
- Add additional links for the second number if needed.

NEXT STEPS I PERFORMED FOR YOU
------------------------------
- Placed your logo in public/ (if provided)
- Inserted your two phone numbers and email (hmwofoh@gmail.com)
- Added a working WhatsApp button and a Formspree-ready booking form
- Created instructions below for connecting to Formspree, Vercel, Netlify, and Zapier

SUPPORT
-------
If you'd like, I can:
- Deploy this site to Vercel or Netlify for you (I'll need repository access or permission to deploy)
- Set up Formspree and replace FORM_ID with a working ID
- Connect bookings to Google Sheets using Zapier/Make
- Create an admin dashboard to manage bookings
- Produce marketing assets (business card, flyers, social posts)

