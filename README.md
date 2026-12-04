# YSSE React Main Portal (Week 9: Dynamic Notices & Events)

A multi-page YSSE Main Portal built with React, Vite, React Router DOM and Tailwind CSS.
In Week 9 the **Notice** and **Event** sections became data-driven: they are fetched from a mock REST API (JSON Server) with the Fetch API instead of being hard-coded or imported.

> All notices and events are **fictional sample content** for practice, not real YSSE announcements.

## Technologies
React 18, Vite, React Router DOM 6, Tailwind CSS 4, Fetch API, JSON Server (dev only)

## Features
- Notices fetched from `GET /notices`, events from `GET /events`
- `NoticeCard` and `EventCard` reusable components
- Homepage: 3 latest notices and the next 3 upcoming events
- `/notices` page: all notices, search (title + description) + category filter working together, sort newest/oldest
- `/events` page: category filter + Upcoming/Past filter, reset filters, upcoming vs past badges
- `/notices/:id` details page fetches a single notice (`GET /notices/:id`)
- **Loading** state (Tailwind skeleton cards + spinner), **error** state (friendly message + Retry button) and **empty** state (separate from errors)
- Event status (Upcoming/Past) is calculated from the event date, so it never goes out of date
- Category-matched cover images (`public/images/covers/*.svg`) set per item through the `image` field in `db.json`. Replace them with real photos any time by changing that path
- Fully responsive, touch-friendly buttons (44px tap targets)

## Project structure
```
db.json                  mock API data (8 notices, 7 events)
db.empty.json            empty data, for testing the empty state
src/
├── components/          NoticeCard, EventCard, LoadingState, ErrorState, EmptyState, ...
├── hooks/               useFetch (generic), useNotices, useEvents
├── pages/               Home, Notices, NoticeDetails, Events, ...
├── services/api.js      all fetch() calls + API base URL
└── utils.js             date helpers, category/status styles
```

## Installation and running
You need **two terminals**: one for the API and one for the React app.
```
npm install

# Terminal 1 - mock API at http://localhost:3000
npm run api

# Terminal 2 - React app at http://localhost:5173
npm run dev
```
Endpoints: `http://localhost:3000/notices`, `http://localhost:3000/events`

To use a different API address, copy `.env.example` to `.env` and change `VITE_API_URL`, then restart `npm run dev`.

## Testing the UI states
| State | How to test |
|-------|-------------|
| Loading | Browser DevTools → Network → set throttling to **Slow 4G / 3G**, then reload |
| Error | Stop the API (Ctrl+C in Terminal 1), reload, then start it again and click **Retry** |
| Empty | Stop the API and run `npm run api:empty` (serves empty arrays), reload |
| Search/filter | Use the search box and chips on `/notices` and `/events` |

## Logo
Copy your YSSE logo to `public/logo.png`. If it is missing, a text logo is shown.
