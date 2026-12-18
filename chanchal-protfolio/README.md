# Chanchal Portfolio

An artist portfolio showcasing Chanchal's artwork, awards, and commission information. It includes an interactive 3D featured artwork carousel, a gallery, and contact details.

## Tech stack

- React
- Three.js, React Three Fiber, and Drei
- Webpack and Babel

## Run locally

From the project directory, install dependencies and start the development server.

```sh
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```sh
npm run build
```

Webpack writes the build to `dist/`. When deploying, also copy `public/images/` and `public/videos/` into `dist/` so the site's media is available at `/images/` and `/videos/`.

## Project structure

- `src/components/` contains the portfolio sections.
- `src/three/` contains the 3D scenes.
- `public/` contains the HTML template, images, and videos.
