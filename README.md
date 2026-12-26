# Website - mayaal.design

This repository holds the source for the website on [mayaal.design](https://mayaal.design).

## Development

This project uses [Astro](https://astro.build/) with JavaScript.
Use [Node.js](https://nodejs.org) 24 and npm, as in CI.

### Building

Run these commands from the repository root.

- `npm ci` installs the project dependencies.
- `npm run dev` (or `npm run start`) starts the development server at [localhost:4321](http://localhost:4321).
- `npm run build` generates the static site in `dist/`.
- `npm run preview` serves the production build locally.

Pages live in `src/pages/`. They use the shared layout in `src/layouts/` and the header and footer in `src/components/`.
Global styles live in `src/styles/`, and static images and PDFs live in `public/images/` and `public/pdfs/`.

### Deployment

To deploy changes create a feature branch with the changes and create a pull request from it.
After the changes passed the CI pipeline tests they can be merged to the `main` branch.
The latest commit from the `main` branch is automatically deployed.
