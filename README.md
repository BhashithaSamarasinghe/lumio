# Lumio

A website for practising multiple choice questions (MCQs), built with React and Vite.

Live site: https://bhashithasamarasinghe.github.io/lumio/

## Run it on your computer

You need [Node.js](https://nodejs.org/) 22.12 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173/lumio/

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site for development |
| `npm run build` | Builds the site into `dist` |
| `npm run preview` | Shows the built site locally |
| `npm run lint` | Checks the code for problems |
| `npm test` | Checks that every question and answer is complete |

## CI/CD

The pipeline is in `.github/workflows/ci-cd.yml`:

1. **Check:** lints the code, runs the tests and builds the site. This runs for every push to `main` and every pull request.
2. **Publish:** puts the site on GitHub Pages. This runs only for `main`, and only if the check passed.
