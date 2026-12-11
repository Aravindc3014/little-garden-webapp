# little-garden-webapp
A shared garden for two. Answer one little prompt a day, reveal each other's replies and watch your love grow

# Our Little Garden

A mobile-first web app where two partners grow a shared plant together by each completing one tiny daily task.

## Stack

- **Frontend:** React, Vite, Tailwind CSS, inline SVG, system fonts
- **Backend:** PocketBase (`pocketbase/pocketbase.exe`)

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- `pocketbase/pocketbase.exe` (already placed in `pocketbase/`)

## Running Locally

You need two terminals — one for PocketBase and one for the Vite frontend.

### 1. Start PocketBase (Backend)

```powershell
.\pocketbase\pocketbase.exe serve --dir=.\pocketbase\pb_data --hooksDir=.\pocketbase\pb_hooks --migrationsDir=.\pocketbase\pb_migrations --http=127.0.0.1:8090
```

PocketBase runs at `http://127.0.0.1:8090` (admin dashboard at `http://127.0.0.1:8090/_/`).

### 2. Start the Frontend

First time only:

```powershell
npm install
```

Start the dev server:

```powershell
npm run dev
```

Open `http://127.0.0.1:5173` in your browser (Vite proxies `/api` requests to PocketBase on port `8090`).

## How to Use

1. **Pairing**
   - **Partner 1:** Switch to **Sign up**, create a username (`3–24` letters, numbers, or `_`) and password (`8+` characters), then click **Create a garden** to get a 6-digit invite code. Your browser's timezone is saved as the garden's timezone.
   - **Partner 2:** Open `http://127.0.0.1:5173` in another browser/incognito window (or sign out), **Sign up**, enter the 6-digit invite code under **Join a partner’s garden**, and click **Join garden**.

2. **Daily Task & Reveal**
   - Both partners receive the same tiny daily prompt from a curated list of 30 tasks.
   - Submit your answer — it stays hidden from your partner on the server until they submit too.
   - Once both submit, both answers reveal and your garden gains **+1 growth day**.

3. **Plant Growth**
   - Growth stages: **Seed** (`0`), **Sprout** (`3`), **Young plant** (`7`), **Budding** (`14`), **Full bloom** (`30`).
   - Your plant never dies. If you miss a day, it looks sleepy until you complete a task together again.

4. **History**
   - Switch to the **History** tab to browse past completed days with each prompt and both partners' answers.
