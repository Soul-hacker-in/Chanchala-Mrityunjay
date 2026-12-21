# Chanchala & Mrityunjay: Wedding Invitation Website

A mobile-first, single-page English wedding invitation with smooth scroll animations, built with Next.js. The design follows the reference video. The content comes from the handwritten card.

**Wedding:** Thursday, 28 January 2027, 6:00 PM IST, Rewa (M.P.)

> This README is the build specification. The app code still has to be written from it.

---

## 1. Experience flow

The page is one vertical scroll with six sections.

| # | Section | What the guest sees | Animation |
|---|---|---|---|
| 1 | Intro | Two hands reaching for each other on parchment, figures and foliage at the bottom | Hands slide in from left and right and meet (about 2.5 s). Sparkles drift. |
| 2 | Hero | Ganesha or Om symbol, shlok, couple names, joined hands, hanging lamps | Lines fade up one by one. Lamps sway gently. |
| 3 | Invitation | Framed parchment with the blessing, both families and the message | Frame fades and scales in, then text appears in steps. |
| 4 | Save the date | Large "28", month, time, countdown, calendar button | Date zooms in. Countdown ticks every second. |
| 5 | Celebrations | Four events with icons | Rows rise in one after another. |
| 6 | Thank you | Closing message, family names, Replay, Share and Directions buttons, temple art | Text fades up. Art has a light parallax. |

---

## 2. Tech stack

| Purpose | Choice |
|---|---|
| Framework | Next.js 16 (App Router, latest patched release) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Motion (`motion/react`, formerly Framer Motion) |
| Smooth scroll | Lenis |
| Icons | lucide-react |
| Fonts | `next/font/google`: Great Vibes (names), Cormorant Garamond (body) |
| Hosting | Vercel |

No backend or database is needed.

---

## 3. Getting started

Use the current Node.js LTS release.

```bash
npx create-next-app@latest wedding-invite --typescript --tailwind --app --eslint
cd wedding-invite
npm install motion lenis lucide-react
npm run dev
```

Open http://localhost:3000.

---

## 4. Folder structure

```
wedding-invite/
├── app/
│   ├── layout.tsx          # fonts, metadata, lang="en"
│   ├── page.tsx            # assembles the sections
│   └── globals.css         # theme colors, parchment background
├── components/
│   ├── sections/
│   │   ├── Intro.tsx
│   │   ├── Hero.tsx
│   │   ├── Invitation.tsx
│   │   ├── SaveTheDate.tsx
│   │   ├── Events.tsx
│   │   └── ThankYou.tsx
│   └── ui/
│       ├── Reveal.tsx      # shared scroll animation
│       ├── Sparkles.tsx
│       ├── Countdown.tsx
│       └── SmoothScroll.tsx
├── data/
│   └── wedding.ts          # all text and dates
└── public/
    ├── art/                # illustrations (WebP/SVG)
    └── og.jpg              # link preview, 1200×630
```

---

## 5. Content (`data/wedding.ts`)

All text lives in this file, so corrections never require editing components.

```ts
export const wedding = {
  invocation: "|| Shri Ganeshaya Namah ||",
  shlokVishnu: [
    "Mangalam Bhagwan Vishnu, Mangalam Garudadhwajah,",
    "Mangalam Pundarikakshah, Mangalaya Tano Harih.",
  ],
  shlokGanesh: [
    "Vakratunda Mahakaya, Suryakoti Samaprabha,",
    "Nirvighnam Kuru Me Deva, Sarva Karyeshu Sarvada.",
  ],
  greeting: "Dear Family and Friends,",
  blessing:
    "By the boundless grace of the Almighty and the blessings of our ancestors, a moment of joy has arrived in our family.",

  bride: {
    name: " Chanchala",
    intro: "Our beloved daughter",
    grandparents: "Granddaughter of Late Smt. Girija Devi and Late Shri Kameshwar Kamat",
    parents: "Daughter of Smt. Usha Kamat and Shri Ashok Kamat",
    address: "A. P. Singh University Quarter No. H-29, Rewa (M.P.)",
  },
  groom: {
    name: " Mrityunjay",
    parents: "Son of Smt. Laxmi Devi and Shri Diwakar Kamti",
    address: "Resident of Faridabad, Haryana",
  },

  message:
    "We request the honour of your presence at their wedding celebrations. Please join us and shower the couple with your love and blessings. Your presence will be our great good fortune. We eagerly look forward to welcoming you.",

  weddingAt: "2027-01-28T18:00:00+05:30",

  events: [
    { date: "25 January 2027", day: "Monday", name: "Matimangar" },
    { date: "26 January 2027", day: "Tuesday", name: "Haldi" },
    { date: "27 January 2027", day: "Wednesday", name: "Mehndi & Sangeet" },
    { date: "28 January 2027", day: "Thursday", name: "Wedding Ceremony" },
  ],

  venue: {
    name: "Rewa Riyasat Marriage Garden, Bypass, Rewa (M.P.)",
    time: "6:00 PM onwards",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Rewa Riyasat Marriage Garden, Bypass, Rewa"),
  },

  family: [
    { relation: "Uncle & Aunt", names: "Renu Kamat, Vijay Kamat" },
    { relation: "Sister & Brother-in-law", names: "Payal Kamat, Rajeev Kamat" },
    { relation: "Brothers & Sisters", names: "Sanjay Kamat, Roshan Kamat, Ajay Kamat, Vagish Kamat" },
    { relation: "", names: "Lavika, Rutva, Lakshita" },
  ],

  host: {
    label: "With warm regards",
    name: "Shri Ashok Kamat",
    address: "A. P. Singh University, H-29, Rewa (M.P.)",
  },
} as const;
```

Headings used in the UI: `Wedding`, `Wedding Celebrations`, `Venue`, `With Best Compliments From`.

---

## 6. Design system

| Token | Value | Use |
|---|---|---|
| `--parchment` | `#F3E7D3` | Page background |
| `--maroon` | `#6E1423` | Headings, buttons |
| `--ink` | `#3B2A20` | Body text |
| `--gold` | `#B08D57` | Borders, dividers |

```css
@import "tailwindcss";

@theme {
  --color-parchment: #f3e7d3;
  --color-maroon: #6e1423;
  --color-ink: #3b2a20;
  --color-gold: #b08d57;
}

body {
  background: var(--color-parchment) url("/art/paper.webp");
  color: var(--color-ink);
}
```

Layout: design for a 390 px wide phone first. On larger screens, center the content in a column with `max-w-md`.

---

## 7. Animation guide

### Shared reveal

```tsx
"use client";
import { motion } from "motion/react";

export function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

### Meeting hands (Intro)

```tsx
<motion.img src="/art/hand-left.webp" alt=""
  initial={{ x: "-60%", opacity: 0 }} animate={{ x: 0, opacity: 1 }}
  transition={{ duration: 2.5, ease: "easeOut" }} />
<motion.img src="/art/hand-right.webp" alt=""
  initial={{ x: "60%", opacity: 0 }} animate={{ x: 0, opacity: 1 }}
  transition={{ duration: 2.5, ease: "easeOut" }} />
```

### Smooth scroll

```tsx
"use client";
import { ReactLenis } from "lenis/react";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return <ReactLenis root options={{ lerp: 0.08 }}>{children}</ReactLenis>;
}
```

### Rules for smoothness

- Animate only `transform` and `opacity`.
- Keep sparkles to about 20 elements.
- Wrap the app in `<MotionConfig reducedMotion="user">`, and disable Lenis and looping effects for users who prefer reduced motion.

---

## 8. Feature details

**Countdown.** Calculate from `weddingAt` inside `useEffect`, so server and browser HTML match. After the date passes, show "Happily Married".

**Add to Google Calendar.**

```ts
const calendarUrl =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=" + encodeURIComponent("Chanchala & Mrityunjay Wedding") +
  "&dates=20270128T123000Z/20270128T173000Z" + // 6 PM to 11 PM IST
  "&location=" + encodeURIComponent(wedding.venue.name);
```

The 11 PM end time is a placeholder.

**Replay.** Scroll to the top and change the `key` on `Intro` so its animation runs again.

**Share.** Use `navigator.share`. If it is unavailable, copy the link to the clipboard.

**Directions.** Open `venue.mapUrl`. Replace it with the venue's exact Google Maps pin.

---

## 9. Artwork needed

| File | Description |
|---|---|
| `paper.webp` | Seamless parchment texture |
| `hand-left.webp`, `hand-right.webp` | Bride's and groom's hands, transparent background |
| `ganesha.svg` | Top symbol |
| `lamps.webp` | Hanging lamps or bells |
| `frame.webp` | Floral border for the invitation |
| `icons/*.svg` | Matimangar, haldi, mehndi, wedding |
| `footer.webp` | Temple and foliage |

Use artwork you draw, commission or license. Do not copy frames from the reference video, as that art belongs to its creator. Keep each image under about 200 KB and load them with `next/image`.

---

## 10. SEO, link preview and privacy

```ts
export const metadata = {
  metadataBase: new URL("https://your-domain.vercel.app"),
  title: "Chanchala ♥ Mrityunjay | Wedding Invitation",
  description: "28 January 2027, Rewa",
  openGraph: { images: ["/og.jpg"] },
  robots: { index: false, follow: false },
};
```

The page shows family names and a home address. `robots` asks search engines not to list it, but anyone with the link can still open it.

---

## 11. Deployment

1. Push the project to a GitHub repository.
2. Import the repository at vercel.com and deploy.
3. Set the real URL in `metadataBase` and redeploy.
4. Send the link on WhatsApp and check the preview image.

---

## 12. Checklist before sharing

- [ ] A family member has proofread every name's English spelling.
- [ ] Confirm the groom's father's surname: the card says **Kamti**, while the bride's family is **Kamat**.
- [ ] Confirm the venue and time for 25, 26 and 27 January. The card gives one venue and time without naming the events.
- [ ] Exact map pin added.
- [ ] Tested on a low-end Android phone and an iPhone.
- [ ] Countdown, calendar, share and replay buttons work.
