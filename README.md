# Award Soundboard

A soundboard for FIRST tournament award ceremonies, built with React,
TypeScript and [Vite](https://vite.dev). It can also run as an Electron desktop
app.

## Getting Started

This project uses [pnpm](https://pnpm.io) 12.4.2, pinned in the `packageManager` field of `package.json`, and Node.js 22.22 or newer (see `engines` in `package.json`).

1. Enable Corepack so the pinned pnpm version is used automatically. Corepack ships with Node.js up to v24; on newer versions, install it first with `npm install -g corepack`.

   ```bash
   corepack enable pnpm
   ```

   Alternatively, a globally installed pnpm 10 or newer switches to the pinned version on its own.

2. Install dependencies:

   ```bash
   pnpm install
   ```

## Available Scripts

In the project directory, you can run:

### `pnpm start`

Starts the development server at [http://localhost:3000](http://localhost:3000) and opens it in your browser (set `BROWSER=none` to skip that).<br>
The page updates as you edit. Type errors are not reported here; use `pnpm typecheck` or `pnpm build`.

### `pnpm test`

Runs the tests with [Vitest](https://vitest.dev): in watch mode when run interactively, once in CI.<br>
To run only some test files, pass a filter: `pnpm test App`.

### `pnpm typecheck`

Type-checks the project with the TypeScript compiler.<br>
`pnpm build` does this too, but `pnpm start` and `pnpm test` do not: they strip the types without checking them.

### `pnpm build`

Type-checks the project, then builds the app for production into the `build` folder.<br>
Asset paths are relative, so the build works from any sub-path (such as GitHub Pages) and inside the Electron app.

### `pnpm preview`

Serves the production build at [http://localhost:4173](http://localhost:4173).<br>
Use this instead of opening `build/index.html` directly: browsers block the app's JavaScript modules on `file://` URLs.

## Deployment

`pnpm run deploy` builds the app and publishes the `build` folder to GitHub Pages.
Note that `pnpm deploy` (without `run`) is a built-in pnpm command and will not run this script.

## Electron

`pnpm electron-dev` (or `pnpm electron-dev-win` on Windows) opens the app in Electron against the development server, and `pnpm electron-pack` packages it from the `build` folder.
These scripts need `electron`, `electron-is-dev` and `electron-builder`, which are not yet dependencies of this project.This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).
