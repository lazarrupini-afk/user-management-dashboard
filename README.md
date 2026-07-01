# User Management Dashboard

A simple CRUD web app for viewing, adding, editing, and deleting users, built with React + Vite and backed by [JSONPlaceholder](https://jsonplaceholder.typicode.com/)'s `/users` endpoint.

## Features

- **View** — fetches and displays all users in a table (ID, First Name, Last Name, Email, Department)
- **Add / Edit** — a single reusable modal form handles both, with client-side validation (required fields + email format)
- **Delete** — with a confirmation prompt before removing a user
- **Search** — live search across first name, last name, and email
- **Sort** — by first name, last name, email, or department (ascending/descending)
- **Filter popup** — filter by first name, last name, email, and department independently
- **Pagination** — 10 / 25 / 50 / 100 rows per page, with page navigation
- **Error handling** — a dismissible banner appears if any API request fails
- **Responsive design** — the table collapses into stacked cards on small screens

## Tech Stack

- React 18 + Vite
- Plain CSS (no UI framework, to keep the bundle small and the styling transparent)
- Native `fetch` API for HTTP requests

## Project Structure

```
src/
  components/     UI pieces (table, form modal, filter popup, pagination, etc.)
  hooks/
    useUsers.js   Owns all user state + calls the API layer for add/edit/delete
  services/
    api.js        The only file that talks to JSONPlaceholder
  App.jsx         Wires everything together: search/sort/filter/pagination logic
  App.css         All styling
```

## Setup & Run Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the printed local URL (typically http://localhost:5173)
```

To build for production:
```bash
npm run build
npm run preview   # serves the production build locally
```

## Assumptions

- **Name splitting**: JSONPlaceholder returns a single `name` field (e.g. "Leanne Graham"). This is split on the first space into `firstName` and `lastName` for display and editing.
- **Department**: JSONPlaceholder has no "department" field, so `company.name` is used to represent it, since it's the closest semantically equivalent field.
- **Simulated persistence**: JSONPlaceholder doesn't actually persist POST/PUT/DELETE requests — it just echoes back a fake successful response. The app treats a successful (2xx) response as confirmation and updates its own local state to reflect the change, so the UI behaves like a real app would.
- **New user IDs**: JSONPlaceholder always returns `id: 11` for any created user, which would cause collisions if you add more than one user in the same session. The app generates a locally unique ID instead (`Date.now()`).
- **Client-side data operations**: Since JSONPlaceholder only returns 10 users and has no server-side query params for this use case, search/filter/sort/pagination are all done client-side on the fetched list rather than via API query parameters.

## Challenges Faced

- JSONPlaceholder's data shape (`name`, `company.name`) doesn't match the fields the assignment asks for (First Name, Last Name, Department), so a mapping layer was needed to translate between the two without leaking that complexity into the UI components.
- Since the API doesn't really persist changes, all CRUD operations needed a "local state as source of truth after a successful response" pattern rather than simply re-fetching the list after each mutation.

## What I'd Improve With More Time

- Add debouncing to the search input to avoid re-filtering on every keystroke at scale.
- Add automated tests (component tests for the form validation and table rendering, at minimum).
- Add loading/disabled states on individual row actions (e.g. a spinner on the Delete button while the request is in flight) rather than only a global loading state.
- Persist state (search/filter/sort/page) in the URL so it survives a refresh and is shareable.
- Swap client-side pagination/filtering for real server-side query params against a backend that actually supports them.
- Add toast notifications for successful add/edit/delete actions, not just errors.
