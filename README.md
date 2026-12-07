# Mickey's Template

A minimal full-stack starting point with a React client and an independent Node API.

## Stack

| Layer      | Tools                                      |
| ---------- | ------------------------------------------ |
| Web        | React, TypeScript, Vite, styled-components |
| API        | Node, TypeScript, native HTTP server       |
| Tooling    | npm workspaces, Prettier, Oxlint           |
| Containers | Docker Compose, Nginx                      |

## Start locally

Requires Node 22.12 or newer.

```bash
npm install
npm run dev
```

The web app runs at `http://localhost:5173` and proxies `/api` requests to the API at `http://localhost:3000`.

## Start with Docker

```bash
docker compose up --build
```

Open `http://localhost:5173`. Nginx serves the built client and proxies `/api` requests to the API container.

## Commands

| Command                | Purpose                                   |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Run the web and API development servers   |
| `npm run build`        | Build both workspaces                     |
| `npm run typecheck`    | Type-check both workspaces                |
| `npm run lint`         | Lint application code                     |
| `npm run format`       | Format the repository                     |
| `npm run format:check` | Verify formatting without writing changes |

## Structure

```text
apps/
  api/  Node API
  web/
    src/
      app/         Application composition
      client/      Client-server communication and state
      components/  Reusable React components
      themes/      Barrel-exported visual system
compose.yaml
```

Imports across web source directories use the `@project/*` alias rooted at `apps/web/src`.
