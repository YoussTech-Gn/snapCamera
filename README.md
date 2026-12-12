# snapCamera

An Expo and React Native camera experiment with photo capture, video recording and QR-code scanning. It uses Expo Router and Expo Camera, with media-library access for saving captures.

## Run locally

```sh
npm install
npm start
```

Camera and media-library features require suitable device permissions. Native functionality should be tested on a supported physical device or development build; simulator and web support can differ.

## Project structure

- `src/app/(tabs)` contains the camera screen.
- `src/components/camera` contains camera controls.
- `src/utils` contains platform-specific helpers.

This is a work in progress, not a production camera application.
