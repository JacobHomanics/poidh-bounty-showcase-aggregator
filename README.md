# POIDH Bounties Aggregator

Barebones [Expo](https://expo.dev) app with responsive web support for mobile and desktop browsers.

## Getting started

```bash
npm install
npm run web
```

Other platforms:

```bash
npm start        # Expo dev server (choose platform in terminal)
npm run ios      # iOS simulator
npm run android  # Android emulator
```

## Web

- **Mobile web**: resize the browser below 768px or use device emulation in devtools
- **Desktop web**: wider layouts use a centered shell with a max width of 960px

Build static web output:

```bash
npx expo export --platform web
```

Output is written to `dist/`.
