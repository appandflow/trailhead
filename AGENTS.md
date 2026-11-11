# Trailhead

A hike recording and trail browsing app. Bare React Native 0.88 (React Native
Community CLI), TypeScript, React Navigation.

## Layout

```
index.js                registers app/_layout.tsx as the Trailhead root component
app/                    screens, laid out like file routes
  _layout.tsx           providers, db init, root stack navigator
  (tabs)/               bottom tabs: Trails, Record, History, Settings
  trail/[id].tsx        trail detail
  hike/[id].tsx         recorded hike detail
src/
  theme/                useTheme(), palettes, spacing, radius
  data/trails.ts        200 seed trails with route geometry (trails.json)
  db/                   op-sqlite + drizzle: schema, client, seed
  lib/                  geo math (haversine, gain, splits) and unit formatting
  store/                zustand stores (settings, in-progress recording)
  components/           shared presentational components
  features/             screen-specific hooks and pieces
ios/  android/          committed native projects
```

## Conventions

- `@/` resolves to the repository root.
- Colors come from `useTheme()`. Every screen supports light and dark mode.
- Units come from `useSettingsStore().units` and are rendered through `src/lib/format`.
- Trail data is static and bundled. Hike data is in SQLite and seeded on first launch.

## Native setup

This is a bare React Native project: `ios/` and `android/` are committed and
are the source of truth for native configuration. Edit them directly. Metro
uses `@react-native/metro-config`; `@/` is resolved by
`babel-plugin-module-resolver`.

Android map tiles need a Google Maps API key in `.env` as
`GOOGLE_MAPS_API_KEY`. Copy `.env.example` to `.env` to supply one.
`android/app/build.gradle` reads the environment variable first, then the
repo-root `.env`. The app builds without a key and shows blank map tiles.

## Running

```bash
npm ci
bundle install
cd ios && bundle exec pod install && cd ..
npx react-native run-ios       # or: npx react-native run-android
```

The repository pins Ruby 3.3.4 and CocoaPods 1.16.2. Run CocoaPods commands
through Bundler, for example `cd ios && bundle exec pod install`.

Note that `-derivedDataPath ios/build` collides with React Native's codegen output
in `ios/build/generated`. Use a derived data path outside `ios/build`, and re-run
`pod install` after deleting `ios/build`.

## Mobile agent loop

Before running or validating the app, read `docs/mobile-agent-loop.md`. UI changes
and visible bug fixes require before-and-after evidence collected with
`agent-device` and included in the pull request. For non-visual bugs, include the
narrow failing command output and its passing result instead.
