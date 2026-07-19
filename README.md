# Inkadia  Printing company UI

React + Vite + Tailwind CSS + Framer Motion. Frontend only for now  forms and
product data are stubbed so a backend/DB can be wired in later.

## Run locally

```bash
npm install
npm run dev
```

## Where to plug in a backend later

- `src/data/products.js`  swap the static PRODUCTS array for a `fetch('/api/products')` call.
- `src/components/Contact.jsx`  the `onSubmit` handler has a TODO marking where to POST the form to your API.
