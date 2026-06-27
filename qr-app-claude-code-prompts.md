# QR Scanner & Generator App — Claude Code Prompt Plan (Expo + MMKV + Redux Toolkit)

How to use this: paste one prompt at a time into Claude Code, in order. Let each step finish, run/test the app, then move to the next prompt. Don't paste multiple steps at once.

**Stack notes before you start:**

- This assumes an Expo project already exists (so Step 1 only sets up the boilerplate inside it, doesn't create a new project).
- **MMKV** (via `react-native-mmkv`) is used instead of AsyncStorage everywhere. MMKV is a native module, so it requires a **custom dev client / EAS Build** — it will NOT work in plain Expo Go. Same applies later for the camera barcode scanner, AdMob, and IAP steps. Run `npx expo install expo-dev-client` early and build a dev client once you hit the first native module step.
- **Redux Toolkit** is used for global state (theme, history, settings, purchase/ads-removed status, ad-frequency counters). Since MMKV reads/writes are synchronous (unlike AsyncStorage), slices can read initial state directly from MMKV at store creation — no redux-persist or async loading screens needed for state restoration.
- **RTK Query** is not needed for most of this app since there's no real backend. It's only introduced later as an _optional_ step for the barcode product-lookup feature, if you choose to wire up a real product database API instead of just a web search fallback.

---

## STEP 1 — Boilerplate Setup: Theme, Colors, Fonts, MMKV, Redux Store (DONE)

```
This is an existing Expo project (do not run `create-expo-app` or scaffold a new project — work inside the current one). Set up the following base architecture for a QR Scanner & Generator app:

1. Install and configure:
   - @reduxjs/toolkit and react-redux for state management
   - react-native-mmkv for storage (run `npx expo install react-native-mmkv` and note that this requires a custom dev client — remind me to run `npx expo prebuild` and build a dev client if one doesn't exist yet)
   - @expo-google-fonts/inter (or Poppins) for custom fonts, plus expo-font and expo-splash-screen for font loading during splash
   - react-navigation (native stack + bottom tabs) along with required Expo-compatible dependencies (react-native-screens, react-native-safe-area-context, react-native-gesture-handler, react-native-reanimated)
   - @expo/vector-icons (already bundled with Expo, just confirm it's available) for icons

2. Folder structure:
   - src/screens
   - src/components
   - src/navigation
   - src/theme
   - src/store (Redux: store.js, and a slices/ subfolder)
   - src/storage (MMKV instance + typed helper functions)
   - src/utils
   - src/hooks

3. Create src/storage/mmkv.js exporting a single configured MMKV instance, plus small generic helpers: getItem(key), setItem(key, value), removeItem(key) that handle JSON.stringify/parse automatically.

4. Create the theme system in src/theme:
   - colors.js with light and dark palettes: primary, primaryLight, primaryDark, background, surface, surfaceVariant, textPrimary, textSecondary, textDisabled, border, divider, success, error, warning, overlay
   - typography.js defining font sizes (xs, sm, base, lg, xl, 2xl, 3xl) and font family mapping to weights (Regular, Medium, SemiBold, Bold) using the installed font package
   - spacing.js with a consistent spacing scale (4, 8, 12, 16, 24, 32, 48)

5. Create src/store/slices/themeSlice.js using Redux Toolkit:
   - State: { mode: 'light' | 'dark' | 'system' }
   - Initial state read directly from MMKV (key: "theme_mode") at slice creation, defaulting to "system" if not set
   - A setThemeMode reducer that updates state AND writes to MMKV synchronously in the same action (use a small middleware, or just call mmkv setItem inside the reducer body since MMKV is synchronous and this is acceptable for this use case)
   - A useAppTheme() hook in src/hooks that combines the Redux theme mode with the device color scheme (via Appearance/useColorScheme) to resolve the actual active theme object (light or dark colors) for components to consume

6. Set up src/store/store.js with configureStore, registering themeSlice for now (more slices added in later steps).

7. Wrap the app root with <Provider store={store}> and apply the resolved theme's background color + status bar style dynamically.

8. Create a simple test screen displaying all theme colors as swatches and font weight samples, with a toggle button to cycle theme mode (light/dark/system) to confirm Redux + MMKV + theme resolution all work together before building real screens.

Do not add app navigation screens yet — just the boilerplate, MMKV setup, Redux store, theme system, and the test screen as the only screen for now.
```

---

## STEP 2 — Navigation Structure (Splash, Bottom Tabs, Stack) (DONE)

```
Set up the full navigation structure using React Navigation. Remove the test screen from Step 1.

Structure:
1. A root Stack Navigator containing:
   - SplashScreen (initial route)
   - MainTabs (bottom tab navigator, shown after splash)
   - ScannerScreen (presented as a full-screen modal, not part of tabs)
   - ScanResultSheet (modal, shown after a successful scan)
   - CreateQRFormScreen (stack screen, pushed from Create tab when a QR type is selected)
   - QRPreviewScreen (stack screen, shown after generating a QR)

2. MainTabs (bottom tab navigator) contains 3 tabs: Home, History, Settings. Use @expo/vector-icons for tab icons, active tab uses theme primary color, inactive uses textSecondary, tab bar background respects the resolved theme from useAppTheme().

3. Create placeholder screens for all of the above (centered Text showing the screen name) in src/screens, each in its own file.

4. Use expo-splash-screen properly: prevent auto-hide on app load, load fonts via expo-font, then hide the native splash and show a custom SplashScreen component (logo + app name centered) for about 1.2 seconds before navigating to MainTabs with navigation.replace.

5. Make sure all screens consume the theme via useAppTheme() for background and text colors.

Confirm navigation works: app should open to splash, then land on Home tab with bottom tabs visible, and theme still toggles correctly via Redux from Settings placeholder for now (just a temporary button if needed to test).
```

---

## STEP 3 — Home Screen UI (DONE)

```
Build out the real Home screen (src/screens/HomeScreen.js).

Layout from top to bottom:
1. Header: (create a header component with necessary props, back arrow button, right item/icon/button etc) app name/logo on the left, settings gear icon on the right (navigates to Settings tab)
2. Two large primary action cards side by side (or stacked on small screens):
   - "Scan" card with a scan icon — navigates to ScannerScreen modal
   - "Create" card with a QR icon — navigates to Create tab
   Both use theme primary color, rounded corners (16px), subtle shadow/elevation.
3. Below that, a "Recent" section header with a "See All" link (navigates to History tab)
4. A list of the last 5 history items — use mock/dummy data for now (we wire up the real Redux history slice + MMKV in a later step). Each item shows: type icon, content preview, timestamp, tappable.
5. Reserve a fixed-height empty container at the bottom labeled with a comment `{/* Banner ad placeholder - wired up in ads step */}` — no ad SDK yet, just reserve layout space.

Make the screen scrollable if content overflows. Follow the theme system from Step 1. Add an empty state UI for no recent history (icon + "No scans yet" text).
```

---

## STEP 4 — Scanner Screen (Camera + QR Detection)

```
Implement the QR/barcode scanner screen (src/screens/ScannerScreen.js) using Expo's camera module.

1. Use expo-camera's CameraView component with barcodeScannerSettings configured to detect QR codes plus common barcode formats (ean13, ean8, upc_a, code128).

2. Request camera permission using expo-camera's permission hooks; show a friendly permission-denied state with a button to open device settings (use Linking.openSettings()) if denied.

3. UI layout:
   - Full screen CameraView
   - A centered square scan-frame overlay (semi-transparent dark mask outside the frame, clear inside) built with absolutely positioned Views
   - Top bar overlaid on camera: back button (left), flashlight toggle icon (right)
   - Bottom-right floating button: "Import from gallery" icon
   - Small instructional text below the frame: "Align code within frame"

4. On successful detection (onBarcodeScanned callback):
   - Trigger a short haptic pulse using expo-haptics
   - Temporarily disable further scanning (debounce) so the same code doesn't fire repeatedly
   - Navigate to ScanResultSheet modal, passing the scanned raw value and detected type. Write a basic utility function in src/utils/qrContentParser.js that detects content type (URL, text, wifi, contact, phone, sms, email) from the raw string pattern.

5. Implement the flashlight toggle using CameraView's `enableTorch` prop.

Don't build the gallery import logic or ScanResultSheet content yet — just navigate to it with the parsed data, we'll build that screen next. Remind me that this screen requires a custom dev client build, not Expo Go, since camera barcode scanning needs the native module rebuilt.
```

---

## STEP 5 — Redux History Slice + MMKV-Backed History Store

```
Before building the result sheet, set up the history state properly so it's ready to be used everywhere.

1. Create src/store/slices/historySlice.js using Redux Toolkit:
   - State: { items: [] }, where each item is { id, type, content, timestamp, source: "scanned" | "created" }
   - Initial state loaded directly from MMKV (key: "history_items") at slice creation, parsed from JSON, defaulting to an empty array if not present
   - Reducers: addHistoryItem (adds to the front of the array, writes the full array back to MMKV), deleteHistoryItem(id) (filters it out, writes back to MMKV), clearHistory (empties array, writes back to MMKV)
   - Since MMKV is synchronous, perform the MMKV write directly inside each reducer body right after updating state — no thunks or middleware needed for this.

2. Register historySlice in src/store/store.js.

3. Create a small useHistory() hook in src/hooks wrapping useSelector/useDispatch for convenient access to history state and the three actions above.

Don't wire this into any screen yet — just confirm the slice is registered and the hook works (e.g., test dispatching addHistoryItem from a temporary button and confirm it appears in Redux DevTools / persists across an app reload by reading MMKV).
```

---

## STEP 6 — Scan Result Bottom Sheet + Smart Actions

```
Build out the ScanResultSheet screen/modal (src/screens/ScanResultSheet.js) that receives the scanned raw value and detected content type from the Scanner screen.

1. Use a bottom-sheet style modal (React Native's Modal with a slide-up animation, or @gorhom/bottom-sheet which is Expo-compatible) covering 50-60% of screen height, with a drag handle at top.

2. Content area shows:
   - An icon representing the detected type (link, text, wifi, contact, phone, email, sms)
   - The content formatted per type (URL shown with domain highlighted; WiFi shows network name + masked password with reveal toggle; contact shows name/phone/email fields)

3. Action buttons row (icon + label), shown conditionally based on type:
   - URL → "Open Link" (Linking.openURL) + "Copy" (expo-clipboard)
   - WiFi → "Copy Password" + show connection instructions (Expo doesn't support direct WiFi connection without a custom native module, so just guide the user to settings)
   - Contact → "Save Contact" (use expo-contacts to add it) + "Call" (Linking with tel:)
   - Phone → "Call Now" + "Copy"
   - Email → "Send Email" (Linking with mailto:) + "Copy"
   - SMS → "Send SMS" (Linking with sms:) + "Copy"
   - Plain text/unknown → "Copy" + "Share" (expo-sharing)

4. Always show "Share" and "Done" (closes the sheet, returns to Scanner ready for next scan) at the bottom.

5. On the sheet opening (i.e., on a successful scan), dispatch the addHistoryItem action from the historySlice/useHistory() hook built in Step 5, with source: "scanned".

Wire this so scanning a real QR code end-to-end now works: scan → result sheet → action → saved to Redux + MMKV history.
```

---

## STEP 7 — Gallery Import for Scanning

```
Add the ability to scan a QR/barcode from an existing image in the gallery, from ScannerScreen.

1. Use expo-image-picker to let the user pick an image from their library.
2. Wire up the "Import from gallery" button built in Step 4: opens the picker, user selects an image.
3. Decode the selected image for a QR/barcode. Expo's camera module doesn't directly decode static images, so use a JS-based decoding library compatible with Expo (e.g., jsQR after extracting image pixel data, or a maintained Expo-compatible barcode-from-image library) — pick whichever integrates with fewest native dependencies given this is an Expo project.
4. If a code is found, navigate to ScanResultSheet with the parsed result, same as a live scan.
5. If no code is found, show a simple alert: "No QR or barcode found in this image."

Test with a screenshot of a QR code saved to your gallery to confirm decode works.
```

---

## STEP 8 — Create QR: Type Selector Screen

```
Build out the Create tab screen (src/screens/CreateScreen.js), replacing the placeholder from Step 2.

1. Header: "Create QR Code" title.
2. A grid (2 columns) of QR type cards, each with an icon and label: Text, URL/Link, Wi-Fi, Contact (vCard), Phone Number, SMS, Email, UPI/Payment, Social Media (Instagram, WhatsApp, Facebook sub-options).
3. Each card navigates to CreateQRFormScreen, passing the selected type as a param.
4. Style cards consistently: rounded corners, icon in a colored circle background, label below, subtle press feedback.
5. Reserve a banner ad placeholder at the bottom (same pattern as Home screen Step 3).

Don't build the actual forms yet — confirm tapping each card navigates to CreateQRFormScreen with the correct type param.
```

---

## STEP 9 — Create QR: Dynamic Forms Per Type

```
Build out CreateQRFormScreen (src/screens/CreateQRFormScreen.js) to render a different form depending on the "type" param.

Implement these forms:
1. Text → single multiline text input
2. URL → single text input with validation, auto-prepend "https://" if missing
3. Wi-Fi → Network Name (SSID), Password, Security Type dropdown (WPA/WEP/None), "Hidden network" toggle
4. Contact → First Name, Last Name, Phone, Email, Company (optional) — builds a vCard string
5. Phone Number → single validated phone input
6. SMS → Phone Number + Message
7. Email → To, Subject, Body
8. UPI/Payment → UPI ID, Payee Name, Amount (optional), Note (optional) — generates a standard UPI deep link string
9. Social Media → username/number field per platform (Instagram/WhatsApp/Facebook), constructs the correct deep link format

Each form should:
- Validate required fields before enabling "Generate"
- Use theme input styling (border, focus state with primary color, error state with error color)
- On "Generate" tap, build the formatted string via functions in src/utils/qrFormatBuilders.js (one function per type), then navigate to QRPreviewScreen with the generated string + type + display label

Use KeyboardAvoidingView for proper keyboard handling.
```

---

## STEP 10 — QR Generation, Preview & Customization

```
Build out QRPreviewScreen (src/screens/QRPreviewScreen.js).

1. Install react-native-qrcode-svg (Expo-compatible) for rendering QR codes.
2. Render the generated QR code large and centered from the content string passed in.
3. Below the QR, a "Customize" expandable section with:
   - Foreground color presets (black, blue, green, purple, red) plus a simple custom color picker if a lightweight Expo-compatible library is easy to add
   - Background color option (white, transparent, light presets)
   - "Add Logo" button — opens expo-image-picker, embeds the chosen image in the center of the QR (react-native-qrcode-svg supports a logo prop)
4. Live-update the QR preview as customization changes.
5. Action buttons: "Save to Gallery" (use expo-media-library to save the QR as a PNG, requesting permission as needed), "Share" (expo-sharing), "Done" (saves to history via the historySlice with source: "created", returns to Create tab).

Test generating at least 3 different types end-to-end (e.g., URL, WiFi, UPI) to confirm formatting + rendering + saving works.
```

---

## STEP 11 — Batch QR Generation

```
Add a "Batch Generate" mode accessible from the Create tab (a button/icon near the top of CreateScreen).

1. Tapping it opens src/screens/BatchGenerateScreen.js, supporting batch generation for Text, URL, and Phone Number types initially.
2. UI: a text area where the user pastes multiple lines (one value per line), with a "+ Add Row" fallback for manual entry. CSV import via expo-document-picker + a simple CSV parser is a nice-to-have if straightforward to add.
3. Show a live count of how many QR codes will be generated.
4. On "Generate All," generate all codes and show them in a scrollable grid, each with a small QR thumbnail and its source text below.
5. Add "Download All" (saves each QR image to the gallery via expo-media-library) and/or "Share All" (share individually in sequence via expo-sharing).
6. Save a single summarizing history entry (e.g., "Batch: 12 QR codes generated") via the historySlice, rather than one entry per code.

Keep this as a secondary/advanced feature accessible from Create, not the default flow.
```

---

## STEP 12 — History Screen (List, Filter, Search, Swipe Actions)

```
Build out the History screen (src/screens/HistoryScreen.js), replacing the placeholder, using the historySlice/useHistory() hook from Step 5.

1. Header: "History" title + a search icon expanding into a search input (filters list by content text, done client-side against the Redux state array).
2. Filter tabs: "All" | "Scanned" | "Created" — filters by the `source` field.
3. FlatList of history items, each row showing: type icon, truncated content preview, relative timestamp (e.g., "2h ago"), tappable (reuse ScanResultSheet logic for scanned items; open QRPreviewScreen with saved data for created items so they can re-share/re-save).
4. Swipe-to-delete (react-native-gesture-handler's Swipeable), dispatching deleteHistoryItem, with an undo toast for 3 seconds.
5. Empty state per filter tab.
6. "Clear All" in a header overflow menu, with a confirmation dialog before dispatching clearHistory.

Confirm deleting/clearing updates Redux + MMKV (verify by reloading the app and confirming the change persisted).
```

---

## STEP 13 — Export History (PDF / CSV)

```
Add export functionality to the History screen.

1. Add an "Export" option in the History screen's overflow menu (next to Clear All).
2. Tapping it shows a small modal: choose "CSV" or "PDF".
3. CSV export: build a CSV string manually (columns: Type, Content, Source, Date) from the Redux history state, write it using expo-file-system, then share it via expo-sharing.
4. PDF export: use expo-print (renders HTML to PDF, Expo-native) to generate a simple formatted table of history items, then share via expo-sharing.
5. Show a loading spinner during export and a success message when done.

Add a code comment: `// This export action is a good candidate for a rewarded-ad gate later`. Don't implement ad logic yet.
```

---

## STEP 14 — Settings Screen

```
Build out the Settings screen (src/screens/SettingsScreen.js).

Sections and rows:
1. Appearance: Theme selector (Light/Dark/System), wired to the themeSlice/useAppTheme() from Step 1 — dispatching setThemeMode updates Redux + MMKV immediately.
2. General:
   - Language selector (UI row opening a modal with a language list — real i18n wiring happens in a later step; for now just dispatch a setting saved via a new small settingsSlice backed by MMKV the same pattern as themeSlice)
   - Clear History (same confirmation pattern as Step 12, dispatches clearHistory)
3. App:
   - Rate this app (Linking to a placeholder store URL constant)
   - Share this app (expo-sharing with a placeholder app store link + message)
   - Remove Ads (placeholder row, code comment `// Wire to IAP in monetization step`, shows "Coming soon" toast for now)
4. Legal:
   - Privacy Policy (WebView or external Linking to a placeholder URL)
   - About / Version number (from app.json's expo.version)

Create src/store/slices/settingsSlice.js (language, and any other simple persisted preferences) following the exact same MMKV-backed pattern as themeSlice from Step 1. Style all rows consistently with icon, label, and a chevron/toggle/value preview on the right.
```

---

## STEP 15 — Barcode (Non-QR) Support Polish

```
Review the Scanner screen and content parser from Steps 4 and 6, and confirm standard product barcodes (UPC-A, EAN-13, EAN-8) are fully supported end-to-end, not just QR codes.

1. Confirm CameraView's barcodeScannerSettings include these formats (set in Step 4).
2. Update src/utils/qrContentParser.js to detect plain numeric barcode content and label it type: "barcode".
3. Update ScanResultSheet to show a "Barcode" icon/label for this type, with actions: "Copy" and "Search Online" (opens a web search for the number via Linking) and "Share".
4. Add a short note in the UI: "Product lookup requires internet."

(Optional, future enhancement — not part of this step: if you later want real product names/images instead of a generic web search, that would be a good use case for RTK Query, since it would be the app's first real API call. Skip this for now unless you want to revisit it.)

Test with a real product barcode to confirm detection and result sheet behavior.
```

---

## STEP 16 — Multi-Language Support (i18n)

```
Wire up real internationalization using react-i18next, with expo-localization for detecting the device's default locale, and MMKV (via the settingsSlice from Step 14) for persisting the user's manual language choice.

1. Set up src/i18n with a default English locale file (src/i18n/locales/en.json) containing all user-facing strings currently hardcoded across Home, Scanner, Create, History, Settings, and ScanResultSheet.
2. Refactor those screens to use translation keys (e.g., t('home.recentScans')) instead of hardcoded strings.
3. Add 2-3 starter locale templates (es.json, ar.json, hi.json) with the same keys, placeholder/English values for now.
4. Wire the Settings language selector to dispatch the language choice into settingsSlice (persisted via MMKV) and switch the active i18next locale immediately, re-rendering all text.
5. If Arabic or another RTL language is included, handle layout direction (RTL) for at least Home and Settings as a basic test.

Confirm switching language in Settings changes visible text app-wide and persists after an app restart (read from MMKV via settingsSlice's initial state).
```

---

## STEP 17 — AdMob Integration: Banner Ads

```
Integrate Google AdMob banner ads using react-native-google-mobile-ads (this has an Expo config plugin — add it to app.json's plugins array and remind me a new dev client build is required after this step since it's a native module).

1. Set up the SDK with Google's official test ad unit IDs for now.
2. Replace the banner ad placeholder comments from Home (Step 3) and Create (Step 8) with actual <BannerAd> components, anchored at the bottom of each screen.
3. Give the banner container a fixed reserved height so the UI doesn't shift when the ad loads or fails.
4. Add basic error handling: a failed ad load should collapse gracefully, not leave a broken UI gap.
5. Create src/utils/adConfig.js centralizing all ad unit IDs as constants, commented with `// TODO: Replace with real AdMob unit ID before publishing`.

Test that banner ads render using Google's test ad units on both Home and Create screens.
```

---

## STEP 18 — AdMob Integration: Interstitial Ads (Frequency-Capped)

```
Add interstitial ads using react-native-google-mobile-ads, with strict frequency capping.

1. Create src/store/slices/adFrequencySlice.js using Redux Toolkit, backed by MMKV the same pattern as themeSlice: tracks a counter of "completed actions" (a successful scan or successful QR generation), persisted so it survives app restarts.
2. Create src/utils/interstitialManager.js that preloads an interstitial ad and exposes maybeShowInterstitial(): checks the Redux counter, shows the ad only every 4th completed action, then resets the counter via a Redux action.
3. Never show an interstitial while the camera is active — only call maybeShowInterstitial() right after the user taps "Done" on ScanResultSheet (Step 6) or QRPreviewScreen (Step 10) and has navigated back to a tab screen.
4. Use Google's test interstitial ad unit ID in adConfig.js.
5. Add a kill-switch constant `INTERSTITIALS_ENABLED = true` in adConfig.js.

Test that the interstitial only appears every 4th scan/generation, never disrupts the camera view, and never shows twice in a row.
```

---

## STEP 19 — AdMob Integration: Native Ads in History List

```
Add native ads inside the History list from Step 12, styled to blend with the list but clearly labeled as an ad.

1. Use react-native-google-mobile-ads' NativeAd component.
2. In the History FlatList, inject a native ad item every 8-10 real history items via a data-transformation function that interleaves ad placeholder objects into the array derived from Redux state (don't mutate the actual stored history — this transformation should happen only in the component/selector layer).
3. Style the native ad card to match regular history rows but with a small "Ad" badge in the corner, per AdMob policy.
4. Use Google's test native ad unit ID in adConfig.js.
5. Exclude ad items from swipe-to-delete, search filtering, and export (Step 13) — they're rendering-only, not real history data.

Test that native ads appear at the correct intervals and don't interfere with search/filter/export logic.
```

---

## STEP 20 — AdMob Integration: Rewarded Ads for Premium Features

```
Add rewarded ads gating two features: History export (Step 13) and Logo embedding in QR customization (Step 10).

1. Create src/utils/rewardedAdManager.js using react-native-google-mobile-ads' RewardedAd, exposing showRewardedAd(onReward) that calls onReward() only if the user watches to completion.
2. On Export tap: show "Watch a short ad to export your history" with "Watch Ad"/"Cancel" buttons, proceeding with export only after the reward callback fires.
3. On "Add Logo" tap: same pattern — "Watch a short ad to unlock logo embedding" before opening the image picker. Once unlocked, don't ask again until app restart — track this with a simple Redux slice flag (in-memory, not persisted, since it should reset each session) or a plain useState if it doesn't need to be global.
4. Use Google's test rewarded ad unit ID in adConfig.js.
5. Add a kill-switch `REWARDED_ADS_ENABLED` in adConfig.js — when false, both features unlock directly with no ad gate.

Test the full reward flow: declining the ad should not unlock the feature, completing it should.
```

---

## STEP 21 — In-App Purchase: Remove Ads

```
Implement a "Remove Ads" one-time in-app purchase using react-native-iap (has an Expo config plugin — add to app.json plugins, requires a new dev client build).

1. Set up a single non-consumable IAP product (placeholder ID, e.g., "remove_ads_lifetime") for Android Play Billing (and iOS if targeted).
2. Create src/store/slices/purchaseSlice.js using Redux Toolkit:
   - State: { adsRemoved: boolean }
   - Initial state read from MMKV (fast local cache) on app launch
   - A thunk that re-validates against the store on launch (restore purchases) and updates both Redux and MMKV if the cached value is stale
   - Actions/thunks: purchaseRemoveAds(), restorePurchases()
3. Wire adsRemoved into every ad component built so far (Banner, Interstitial, Native, Rewarded): if true, skip rendering/showing ads entirely, and skip the rewarded-ad gates from Step 20 (unlock those features directly).
4. Update the Settings "Remove Ads" row (Step 14): if not purchased, tapping triggers the real purchase flow with a placeholder price string; if purchased, show a checkmark/"Ads Removed" label, disabled.
5. Add a "Restore Purchases" row below it for reinstalled-app users.

Test the full purchase flow with a sandbox/test account if available, confirming ads disappear app-wide immediately after purchase, no app restart needed.
```

---

## STEP 22 — Final Polish, App Icon, Splash Branding, Build Config

```
Final polish pass before release build:

1. Replace the placeholder app icon and splash assets in app.json (icon, splash, adaptiveIcon for Android), matching the app's primary brand color from the theme system. expo-splash-screen handles the in-app splash transition already set up in Step 2.
2. Set the correct app name, slug, bundle identifier (iOS) / package name (Android), and version in app.json.
3. Review every screen for loading states — history loading, ad loading, export — all should show spinners/skeletons instead of blank screens.
4. Add a global ErrorBoundary component wrapping the app root for a friendly "Something went wrong" screen instead of a hard crash.
5. Review the permissions list (camera, photo library, contacts) declared via Expo config plugins, and make sure each has a clear, honest usage description string (ios.infoPlist usage descriptions / Android permission rationale) for store review.
6. Add a basic Privacy Policy page (placeholder content, reminder to fill in real legal text) linked from Settings (Step 14).
7. Confirm all AdMob test IDs and IAP placeholder product IDs are marked with TODO comments, easy to find and swap for production IDs.
8. Run `eas build` (or your configured build pipeline) for a release build and confirm it completes successfully with no warnings tied to the native modules added in Steps 4, 17, 18, 19, 20, 21.

Confirm the production build runs correctly on a real device, not just the dev client.
```

---

## Notes on sequencing

- **Steps 1–14** give you a fully working, ad-free app you can use end-to-end. Test thoroughly here — it's much easier to debug a clean app than one with ad SDK noise in the logs.
- The first time you hit a step needing a native module (Step 4's camera, Step 17's AdMob, Step 21's IAP), you'll need to rebuild your custom dev client (`eas build --profile development` or `npx expo run:android` / `run:ios`). Plain Expo Go will not work past Step 4.
- **Steps 15–16** are the "why choose us" differentiators — optional to reorder or skip for v1 if you want to ship faster.
- **Steps 17–21** are monetization — always use Google's test ad unit IDs until you're ready to submit to Play Store, or you risk policy violations/account suspension for invalid traffic during testing.
- Before Step 22, get a real AdMob account, real ad unit IDs, and Play Console IAP product set up — that paperwork takes a few days to approve, so start it while working through Steps 15–21.
