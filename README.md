# expo-system-ui keeps the first background color on iOS

A blank Expo app (SDK 58) with `expo-system-ui`. The root view is transparent, so the window background color shows.

## Steps

1. `npm install`
2. `npx expo run:ios --configuration Release`. The window is blue (`backgroundColor` is `#0000ff` in `app.json`).
3. Change `backgroundColor` in `app.json` to `#ff0000`.
4. `npx expo prebuild -p ios`, then `npx expo run:ios --configuration Release` again, over the installed app.

Expected: the window is red.

Actual: the window is still blue. `Info.plist` in the new build has the red value in `RCTRootViewBackgroundColor`.

5. Delete the app from the simulator and install the same build again. The window is red.
