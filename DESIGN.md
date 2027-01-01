# Usama Aman portfolio: design

Two pages, dark plum and gold, built around scrolling. **Home** introduces Usama and shows three apps. **Portfolio** holds every project. Each section has its own movement so nothing repeats.

## Goal

A client who arrives from LinkedIn or Fiverr should understand in ten seconds what Usama does (mobile apps, websites, bug fixes), see real work, and know how to get in touch.

## Brand

| Token | Value | Use |
|---|---|---|
| `--ink` | `#130B14` | page background |
| `--plum` | `#4C294F` | main brand surface |
| `--purple` | `#744B78` | accent on light |
| `--lavender` | `#DCCBDD` | secondary text on dark |
| `--cream` | `#FAF6F0` | light sections, text on dark |
| `--gold` | `#C7A46A` | buttons, numbers, accent on dark |

Logo: the open ring (U) with the A inside, from `Branding/Logo`.
Type: Plus Jakarta Sans, the same face as the branding video. Headlines 700 with tight tracking, body 500.

## Navigation

The logo sits at the top. The menu is a glass dock that stays at the bottom of every page: Home, Portfolio, About, Contact and a round WhatsApp button. The glass bends what is behind it (Chrome, Edge) or frosts it (phones, Safari, Firefox), and its text turns dark over pale sections. A glass lens marks the current item. Press and slide it to change page.

## Home

| # | Section | What happens |
|---|---|---|
| 1 | Hero | Letters drop in and turn gold near the pointer. On scroll the logo ring grows and opens onto a wall of app icons |
| 2 | About | The statement lights up word by word, a gold ring draws itself around the photo, facts slide in |
| 3 | Ribbons | Two bands slide in opposite directions and lean when you scroll fast |
| 4 | Three apps | A 3D phone turns over to each app while the page colour changes |
| 5 | Live code | Code types itself and the ride-tracking screen comes alive |
| 6 | Toolbox | Skills and app icons fall in with real physics. Drag, throw or shake them |
| 7 | Bug fixes | Issues turn from red to fixed one at a time |
| 8 | Numbers | Figures slide and grow from opposite sides |
| 9 | Contact | The gold horizon rises. WhatsApp, email, Fiverr |

## Portfolio

All nine apps on the 3D phone, three websites that grow from small to full size, a reel of nine videos, then the full list with store links.

The reel slides sideways as you scroll, swipe or drag it. The edit in the middle plays a light 10 second preview without sound, and pressing it opens a player with sound. The first two are the services videos, which open in 16:9 on a computer. The rest are labelled as samples because they use film clips.

Pages open like a ring growing from the dock. On phones they fade in, because the ring is slow there.

## WhatsApp

Every WhatsApp button opens the same picker. The page darkens in a circle and white message bubbles spring up from the round button. The chosen one turns green with two ticks, then WhatsApp opens with that text. The messages are `whatsappMessages` in `data/content.ts`.

## Rules

- Text is English, first person, short.
- Only facts from the CV or from Usama: 5 years React Native and web, 4 years on Fiverr, 50+ apps.
- No link goes on the page unless it opens.
- With "reduce motion" on, everything is visible without pinning or smooth scroll.
- Works from 360 px wide. Touch targets are at least 44 px.

## Built with

Next.js (App Router, TypeScript), GSAP ScrollTrigger, Lenis, Three.js, Matter.js, plain CSS.

## Where to edit

- Projects, links, about text and contact details: `data/content.ts`
- Your photo: put it in `public/` and set `photo` in `data/content.ts`
- Which apps are on the home page: `featured` in `data/content.ts`
- Colours and type: `app/globals.css`
- Video edits: `edits` in `data/content.ts`, files in `public/edits`, with a small silent copy in `public/edits/preview`
- Images: `public/screens`, `public/icons`, `public/sites`
