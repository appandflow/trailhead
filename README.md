# Trailhead

A reusable bare React Native app for testing local `stim` iOS and Android
workflows. It is the Expo Trailhead app converted to the React Native Community
CLI layout, with no Expo packages.

Browse a catalogue of 200 trails with route maps and elevation profiles, record a
hike with live GPS tracking, and review your history with per-month stats and
charts.

<a href="./docs/media/trailhead-demo.mp4"><img src="./docs/media/trailhead-demo.gif" alt="Trailhead demo" width="320"></a>

![Trailhead screens](./docs/media/trailhead-screens.png)

## Screens

| | |
|---|---|
| **Trails** | Searchable, filterable catalogue of 200 trails. Filter by region and difficulty, sort by name, distance or rating. |
| **Trail detail** | Route map with start/end markers and a coverage overlay, stats, description, tags, and an elevation-gain summary with average grade and high/low points. |
| **Record** | Live recording: full-screen map following your position, a draggable stats sheet with duration, distance, ascent and pace, and start/pause/stop. Tracks in the foreground only; saves the track to SQLite on stop. |
| **History** | Recorded hikes grouped into month sections with per-month distance, lifetime totals, and a bar chart of the last six months. |
| **Hike detail** | The recorded route on a map, an elevation profile, a stat grid, and a per-kilometre splits table. |
| **Settings** | Metric/imperial units applied app-wide, hike reminders, offline map tiles, storage and reset, app version. |

## Stack

React Native 0.88 (Community CLI), TypeScript, React Navigation. Maps via
`react-native-maps`, charts via `@shopify/react-native-skia`, lists via
`@shopify/flash-list`, storage via `@op-engineering/op-sqlite` with Drizzle, preferences via
`react-native-mmkv`, animation via Reanimated and Gesture Handler.

The native projects are committed and edited directly.

## Getting started

```bash
npm ci
bundle install
stim doctor
stim start
stim ios       # or: stim android
stim logs --errors
stim stop
```

Install Stim with `npm install --global stim`, or replace `stim` with `npx stim`.

Android builds do not require secrets. To show Android map tiles, copy
`.env.example` to `.env` and add a Google Maps API key.

For direct checks without Stim, use `npx react-native run-ios` or
`npx react-native run-android`.

The repository pins Ruby 3.3.4 and CocoaPods 1.16.2. Run direct CocoaPods
commands through Bundler, for example `cd ios && bundle exec pod install`.

TypeScript uses RN's temporary `react-native-legacy-deep-imports` condition
until the dependencies support the new strict types.

See [AGENTS.md](./AGENTS.md) for how the project is laid out and the native setup
gotchas.
