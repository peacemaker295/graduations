# Graduation invitation

Use English for interface copy, accessibility labels, dates, metadata, calendar downloads, and documentation. Preserve personal and place names.

## Guest invitations

The general invitation lives at `/`. Each record in `data/guests.json` adds a personal invitation at `/invite/<slug>`.

- Add a unique lowercase hyphenated slug, a display name, and a message. Separate paragraphs with `\n\n` in JSON.
- Keep a slug stable after sharing the link. Guests with the same display name can have distinct slugs.
- Rebuild and deploy after editing the list. Next.js generates these pages at build time. The lookup in `data/guests.js` rejects duplicate slugs and incomplete records. Unknown links return 404.
- Keep the guest list on the server. Pass only the current guest’s details to the invitation.

## Development

- Run `npm install` and `npm run dev` locally. Verify production with `npm run build`.
- Both routes use `components/GraduationPage.jsx`. Arrange sections there and keep each section in its own component.
- Update graduate and ceremony details in `data/graduation.js`. Include the Vietnam time offset. The page and calendar download use the same event data.
- Configure all six photo slots in `data/photos.js`. A null `src` displays the slot’s caption and a placeholder label. To fill a slot, put your image in `public/photos/` and set its `src` to a path such as `/photos/portrait.jpg`. The first three memories also appear in the journey strip. Edit portrait framing and falling petals in `components/Hero.module.css`.
- Keep the cream and pastel pink palette, dark plum text, and local DejaVu Serif fonts. Preserve keyboard focus and reduced-motion support.
- Verify mobile layout, the envelope transition, guest messages, map links, and calendar downloads after changes. The RSVP form copies a reply for guests to send directly to Thùy.
