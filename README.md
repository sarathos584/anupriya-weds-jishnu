# Anupriya & Jishnu

The single invitation page is served at `/`. Edit the ceremony details in `app/page.tsx`.

Use Node.js 22 and run `npm ci`, then `npm run dev`. Open http://127.0.0.1:3000.

Run `npm run lint`, `npm run typecheck` and `npm run build` before deployment. Use `npm start` to serve the production build.

The social preview is a screenshot of the invitation. After changing the card, capture the portrait `article` at 2× resolution after fonts load and replace `app/opengraph-image.jpg`. Keep its alt text in sync.
