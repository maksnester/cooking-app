# Cooking Companion

Local Expo / React Native app for exploring cooking prompts. The current home screen lets you choose a suggestion, then edit it in the prompt field. Suggestions only fill the field; this screen does not send requests.

## Start locally in Expo Go

Requirements: Node.js 22.13 or newer and npm. Install Expo Go on your iOS or Android device.

```sh
npm install
npm start
```

Scan the QR code shown in the terminal with the camera app on iOS or the Expo Go QR scanner on Android. The phone and computer should be on the same Wi-Fi network. If the network blocks local connections, stop the server and run `npm start -- --tunnel`.

For an iOS Simulator, run `npm run ios`. Expo will open the project in Expo Go if it is installed in the simulator.

No AWS account, cloud credentials, or secrets are needed to launch this UI.

## Tests

Run the React Native component tests with:

```sh
npm test
```

Vitest with `vitest-native` and React Native Testing Library covers suggestion selection, prompt editing, CTA readiness, the no-request behavior, and the scroll/dismissal configuration. Native keyboard movement and actual touch gestures still need an Expo Go check on a device or simulator.

## Dependencies

The app uses Expo SDK 58 with its matching React Native 0.88 and React 19.3 versions. These versions are pinned; keep React and React Native on the versions supported by the selected Expo SDK. The Expo SDK reference is at https://docs.expo.dev/versions/.
