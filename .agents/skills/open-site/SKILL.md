---
name: open-site
description: Turn the sample name card into the owner's own. Fits the name, job, contacts, the three faces for work, customers and friends, works, shop, films, meeting days, typeface, edge color, tab title and share image to them, connects database and storage, copies the card and its photos, prepares the admin and the handing screen, and switches the site to receive real meeting notes. Use when the user sends the setup message with their details, asks to fit the card to them, connect a database or storage, edit the card in the admin, hand the card over with a QR, receive real notes, or asks why the admin or the handing screen is closed or a note did not arrive.
---

# Open the card

The tables, migration and admin already exist; only the database and storage are not
connected. What visitors see now is a sample from `src/lib/sample-site`, and a meeting note
goes nowhere. This skill makes that sample the owner's card, then moves it into the database
so they edit it in the admin and hand it over from their own phone.

Run it from start to finish.

- The setup message with details, or "내 명함에 맞게 바꿔 줘": fit the card first (steps 1 to
  3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:site` says the stored card was kept (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_SITE_MODE=live` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/sample-site/content.ts`. Note what is filled in, what is blank and what still
   says 백이든, 이든, 오픈폴드, Eden, Open Fold, example.com, ○○ or 000. If the site is already live,
   change it in the admin instead of the sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank lines,
   how the name should be pressed into the paper (two short words look best, Korean or
   English), which contacts to show on which face, meeting days, how many days to keep
   meeting notes, and the admin email and password (step 9). Say that a phone number and
   address stay off until they ask for them on a face. Do not ask again for what was given. If
   they say to decide or leave something open, turn that card off and list it at the end.
3. **Fit the card.** Change every place in the table below, then open every face at 390px and
   1440px, flip it, save the contact file and open `/hand`.
   `grep -rnE "백이든|오픈폴드|Eden|Open Fold|example\.com" src docs/brand` must find nothing
   outside `src/services/admin` and tests.
4. **Say what will happen.** A database and a public photo storage will be created, the card
   copied in, and the site switched to receive real notes at the end. The setup message or a
   request to connect is the approval for the remaining steps, migration included: go on
   without asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Call the Comwit MCP `setup_database`, then `setup_storage` with
   `"public": true`, and run every returned `nextSteps`. On `not_ready`, recheck
   `list_cloud_resources` at the interval it returns. Keep the existing `schema.ts`,
   `src/server/db/index.ts`, `src/server/storage/index.ts` and `src/lib/image.ts`.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the card.** Run `pnpm seed:site`. It uploads the photos in two sizes, saves the card
   and gives every face that is not on the first screen a new address that is hard to guess.
   It never overwrites a card that is already stored.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SITE_MODE=live`, a long random `ADMIN_AUTH_SECRET` if missing (changing it
   signs everyone out), and the admin path. `pnpm admin:path` writes the path to `.env`;
   register the same `NEXT_PUBLIC_ADMIN_BASE_PATH` in `upsert_envs`. Also register the live
   address as `SITE_URL` in `upsert_envs` if it is missing or the domain changed.
9. **Admin account.** The owner chooses the login email and password. Put them in `.env` as
   `ADMIN_INITIAL_EMAIL` and `ADMIN_INITIAL_PASSWORD` and run `pnpm admin:create`, which
   removes both lines. Follow `src/services/admin/.ai.md`; never invent or show them.
10. **Check, then publish.** Locally compare the card with what you checked in step 3 (or the
    sample). Leave one meeting note, find it in the admin, then delete it. Run
    `pnpm run validate` and `pnpm test`, commit, push, publish and open the live site.
11. **Teach the handing screen.** Tell them to sign in to the admin once on their phone, open
    `/hand` there and add it to the home screen. After that it opens without internet. Ask them
    to scan each QR with another phone and save the contact once before handing it to anyone.

## What to change for the owner

Use only what they gave. Never invent clients, followers, awards, prices, addresses or
reviews; turn the card off and list it at the end.

| What | Where |
| --- | --- |
| Pressed name, job, name saved in contacts | `faces[].title`, `job`, `name`, `saveAs` in `src/lib/sample-site/content.ts` |
| Contacts | `contacts`, then `faces[].shows` decides which face shows what. Leave `phone` and `address` out of `shows` unless they asked. |
| Faces | `faces`. Always three: `work`, `guest`, `friend`. Rename `label` and `choice` if they hand cards to other people. `listed: false` keeps a face off the first screen and out of search. |
| Addresses | `faces[].slug`. They are in every QR, so settle them before printing or handing. |
| Order of cards, cards to hide | `faces[].cards` |
| Greeting card | `faces[].note`. Without a photo the word `Hello` is pressed instead. |
| Works, shop, films | `works`, `shop`, `film`. Set `ad: true` on every sponsored or affiliate link; the mark is a legal duty. |
| Meeting | `meet`. With their own booking address in `meet.url`, no notes are received here. |
| Typeface and edge color | `faces[].type` (`clarendon`, `gothic`, `typewriter`) and `faces[].edge` |
| Desk and ink colors | The `:root` block in `src/app/globals.css`, `desk.module.css`, the same background in `src/app/manifest.ts` and `themeColor` in `src/app/layout.tsx`. Keep text contrast at 4.5:1 or more. |
| Words pressed on the cards | `pressed` in `src/lib/site/copy.ts`. Four or five letters. |
| Photos | Run `node scripts/photos.mjs <folder>`; it crops to 4:5. Without photos, keep the samples and say which ones must be replaced before handing the card over. `public/site/paper.webp` is the paper itself: keep it. |
| Tiny name in the corner | `mark`. Empty hides it. |
| Tab title, share image | `src/lib/seo/site-config.ts`, `public/og.png` (edit `docs/brand/og.html` and capture it at 1200×630) |
| Icons | Edit `docs/brand/icon.html`, capture it at 1024×1024 and run `pnpm brand:icons <file>` |
