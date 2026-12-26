# Nexora Academy student site

Japanese and SSW 1 / SSW 2 skills study for registered students. Students sign up, staff approve them, and each student gets a dashboard with saved progress.

## Run it on your computer

Needs Node.js 22.18 or newer.

```bash
npm install
npm run build
npm run staff:create -- --name "Full name" --email name@example.com
node server/index.ts
```

Open http://localhost:3000. `staff:create` prints a temporary password, which must be changed at the first sign-in. Staff approve students, choose their modules, give assignments, add classes, answer student writing and reset passwords.

While changing the code, run `npm run dev:server` and `npm run dev` in two terminals.

Checks: `npm test`, `npm run lint`, `npm run build`.

## Put it online

The site is one Node.js program and one data folder.

| Setting | Meaning |
| --- | --- |
| `PORT` | Port to listen on. Default 3000. |
| `DATA_DIR` | Folder for the database. Default `./data`. It must be on a disk that survives restarts. |
| `TRUST_PROXY=1` | Set this only when a proxy you control is in front. It is used for sign-in limits. |

- Start with `npm start`. This needs HTTPS in front, because the sign-in cookie is sent over HTTPS only.
- Run one copy of the program. Sign-in limits are kept in memory.
- Back up `DATA_DIR` every day. It holds names, emails, password hashes and all progress. To copy it safely while the site runs: `sqlite3 nexora.db ".backup backup.db"`.

## Lesson protection

- Lessons and answers stay on the server. A lesson is sent only to an approved student enrolled in it, one at a time, and answers are sent only after the student answers.
- Printing gives one line of text. Copying, right-click and saving are blocked on lesson pages.
- The student's name and number appear across every lesson.
- One sign-in at a time, sign-out after 30 quiet minutes, 60 different lessons an hour, and a record of each lesson opened.

A website cannot stop a phone camera or a screenshot. The name across the page shows whose copy it is.

## Lessons

All lessons are in `server/content/`. Japanese is written as `{漢字|かんじ}`, which shows furigana. Put the right answer first in each question; the site moves it. Do not reorder questions after students have started, because progress is saved by position.

To add a job category, copy a file in `server/content/modules/`, then add it to `MODULES` in `server/content/index.ts`. Categories without a module show as "In preparation".

The questions are original practice questions, not official exam questions. Have someone who works in the job check each module before students use it.
