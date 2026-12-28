# Corvus Duo Labs website

Next.js (App Router), TypeScript and Tailwind CSS.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site locally |
| `npm run check:content` | Lists everything still missing or unconfirmed |
| `npm run build:preview` | Builds with placeholders allowed; search engines are told to stay out |
| `npm run build` | Builds for launch; stops if anything is missing or unconfirmed |
| `npm run art` | Re-renders the site images (macOS, needs clang; about a minute) |

## Changing content

All text lives in `src/content`. Page components do not need to change.

- `todo("...")` marks information nobody has supplied. Replace it with the real value.
- `draft: true` marks text written for you. Read it, correct it, then delete the line.
- Projects are in `projects.ts`. Leave `outcomes` out unless the result was measured.
- The Work and Labs links appear in the navigation once `projects.ts` or `labs.ts` has an entry.

## Contact

GitHub Pages runs no server code, so Web3Forms delivers the contact form to the inbox. To connect it,
request an access key at https://web3forms.com with the company email address, then set `formKey` in
`src/content/site.ts`. The key is meant to be public. Until it is set, the form opens the visitor's
email app with the message filled in.

## Hosting

Every push to `main` builds the site and publishes it to GitHub Pages at https://corvusduo.com
(`.github/workflows/deploy.yml`). The workflow uses `build:preview`, so placeholders are visible and
search engines are told to stay out. To launch, resolve everything `npm run check:content` lists, then
change `build:preview` to `build` in the workflow.

## Images and logo

- `src/images` is artwork rendered by the code in `art`, except the raven, which is supplied in
  `design/raven-original.webp`. To change the raven, replace that file and run `npm run art`.
  To use a photograph for another image, replace it in `src/images` and keep its name.
- `public/brand` holds an SVG traced from `design/logo-original.png`. Replace it with the designer's
  vector file if one exists.
- `design/homepage-reference.webp` is the style reference only. No part of it is used on the site.

## Design tokens

Colours, fonts and type sizes are at the top of `src/app/globals.css`.
