# Digital Twins Frontend

Web portal of the DigiTDevOps digital twin creation and operation platform. It provides sign-in and
registration, organization and user management, and hosts the digital twin tools (twin builder,
fragment, widget, simulation model and machine learning registries), which are loaded as
federated micro-frontends.

## Locally

`npm install --global --force yarn` <br />
`corepack enable` <br />
`yarn set version 4.9.1` <br />
`yarn install` <br />
`yarn run start` <br />

## Docker

**Change 'NODE_ENV' inside 'DigitalTwinsFrontend.env':**

'NODE_ENV=development' - uses '.env.development' <br />
'NODE_ENV=production' - uses '.env.production' <br />

`docker compose up`

## Tests

`yarn run test`

If you have slow performance running tests inside Docker container, complete installation step and run tests locally.

## Brands

The visual brand (colors, logo, favicon, title and brand texts) is chosen at build time with
`--agent=<brand>` (default and only brand: `digital-twins`). Brands live in `src/brands/<brand>/`; see
`vite.config.mts` for what is copied where.

## Folder structure

```
src/
├── apiServices/        # Axios instances and RTK Query base query
├── assets/             # Images and brand logo components
├── brands/             # Brand palettes, logos, favicons and brand translations
├── components/         # Shared UI components
├── contexts/           # React contexts (UI preferences, drawer state)
├── guards/             # Route guards (signed-in / signed-out pages)
├── hooks/              # Shared hooks (menu items, dashboard routes, …)
├── layout/             # Application frames: dashboard, public (auth/legal) pages
├── locales/            # i18next setup and translations
├── pages/              # Route entry components
├── routes/             # Router setup and route paths
├── sections/           # Feature implementations used by pages
├── socket/             # WebSocket client and provider
├── store/              # Redux store and RTK Query API slices
├── themes/             # MUI theme: palette, typography, component styles
├── types/              # Shared TypeScript types and MUI type augmentations
└── utils/              # Helper functions
```

## Technology stack

- React 19, TypeScript, Vite
- Material UI 7 and MUI X (Data Grid, Date Pickers)
- Redux Toolkit and RTK Query, Axios
- React Router
- i18next (English, Latvian; more via the API)
- Module federation (`@originjs/vite-plugin-federation`) for the digital twin tools
- Socket.IO client
