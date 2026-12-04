# BaliRide

BaliRide is a booking landing page for a scooter rental business in Bali. Visitors can compare bikes, estimate the cost of a rental, and send their booking details to the operator through WhatsApp.

[Live Demo](https://baliride.vercel.app/)

<details>
<summary>Project screenshot</summary>

![Preview](./screenshot.png)

</details>

## Tech Stack

![Next.js](https://img.shields.io/badge/Next.js-24283B?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-24283B?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-24283B?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-24283B?style=flat-square&logo=tailwindcss&logoColor=white)

## Features & Architecture

- Filter the fleet by scooter, maxi scooter, or adventure bike.
- Choose rental dates and extras to see a price estimate before sending a prefilled WhatsApp message. The operator handles availability and confirmation in chat.
- `app/` holds the Next.js App Router pages and global styles, `components/` contains the catalog and booking UI, and `data/` defines the bikes and add-ons.

## Installation & Run

Requires Node.js 20.9 or later and npm.

```bash
git clone https://github.com/kuttubaj/baliride.git
cd baliride
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use `npm run build` to create a production build or `npm run lint` to check the code.
