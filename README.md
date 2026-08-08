# The Ledger — CRUD Student Records App

A minor web development project demonstrating a complete **CRUD** (Create, Read, Update, Delete) application, built with plain HTML, CSS, and JavaScript — no frameworks or backend required to run it.

## Live Demo
After hosting on GitHub Pages, your link will look like:
`https://yourusername.github.io/crud-app-demo/`

## What CRUD Means Here

| Operation | Where it happens | What it does |
|---|---|---|
| **Create** | "+ New Entry" button → form | Validates input, then adds a new record object to the in-memory `records` array |
| **Read** | Page load + search box | Filters `records` by name/course/email and renders them as cards |
| **Update** | "Edit" button on a card → form | Opens the same form pre-filled, finds the record by ID, and overwrites it on save |
| **Delete** | "Delete" button → confirmation | Removes the record from the array by ID after the user confirms |

## Project Structure

```
crud-app-demo/
├── index.html   → page structure and markup
├── style.css    → all visual styling (card-catalog theme)
├── script.js    → CRUD logic, form validation, search/filter
└── README.md    → this file
```

## How the Data Works

All records live in a single JavaScript array (`records`) inside `script.js`. This means:
- The app is fully functional and interactive in the browser.
- Data resets whenever the page is refreshed (no backend/database is connected).

### Turning this into a full-stack CRUD app
To persist data permanently, the array operations in `script.js` (`push`, `findIndex`, `filter`) would be replaced with `fetch()` calls to a backend API, for example:

- `POST /students` → Create
- `GET /students` → Read
- `PUT /students/:id` → Update
- `DELETE /students/:id` → Delete

...backed by a database such as MongoDB, MySQL, or PostgreSQL, and a server built with Node/Express, Django, or a similar framework.

## Features
- Add, search, edit, and delete records instantly
- Form validation with inline error messages
- Delete confirmation to prevent accidental removal
- Toast notifications after every action
- Fully responsive layout

## How to Run Locally
Just open `index.html` in any browser — no build step or server needed.
