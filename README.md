# E-Invoice App

A web app for creating German e-invoices in the XRechnung format.

**[Try the live demo](https://e-invoice-app-five.vercel.app)** (click "Try the demo", no account needed)

![Invoice list](screenshots/invoices.png)

## Why

Since 2025, businesses in Germany must be able to receive e-invoices.
From 2028, almost all of them must also send them to other businesses.

## Features

- Sign up, register a company and add customers
- Write invoices with several items
- Finalise an invoice: it gets the next number and its XRechnung file
- Download the XRechnung and mark invoices as paid
- Every user sees only their own company's data

## Technical details

- Generated invoices pass the official [KoSIT validator](https://github.com/itplr-kosit/validator)
- Amounts are calculated in whole cents to avoid rounding errors
- The number and the XML are saved in one database transaction
- The XML is stored when finalising, so an invoice never changes later

## Built with

Next.js, React, TypeScript, Tailwind CSS, Prisma, PostgreSQL, Better Auth, Zod, Vercel

## Limits

One VAT rate per invoice (19% or 7%), and hours are the only unit.

## What I learned

Through this project I've managed to check user input with Zod and to work with a database through Prisma, including transactions: an invoice gets its number and its XML together, or not at all. 
I've also learned to think about visitors.The live site has a demo login, so people can try the app without account, and saving is blocked on the server, not only in the buttons.
I'm planning to keep working on it so that i can provide a better full version for future uses, next are more units, several VAT rates and a PDF version.

## Run it locally

1. `npm install`
2. Create a `.env` file with `DATABASE_URL`, `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL`
3. `npx prisma migrate dev`
4. `npm run dev`

The design is based on the WordPress theme [Gradus](https://wordpress.org/themes/gradus/).
