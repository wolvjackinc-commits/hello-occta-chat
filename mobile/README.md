# OCCTA mobile apps

Two Capacitor apps, both shells around the live site so every site change reaches them without a store release:

| Folder | App | Store ID | Opens |
|---|---|---|---|
| `customer/` | OCCTA | `uk.co.occta.app` | `https://www.occta.co.uk/` (app home via `useAppMode`) |
| `admin/` | OCCTA Admin (staff only) | `uk.co.occta.admin` | `https://www.occta.co.uk/admin` |

The site recognises the apps by user agent (`OCCTAApp/` and `OCCTAAdminApp/`, see `src/hooks/useAppMode.tsx`).
When the phone is offline the app shows `www/offline.html`.

Builds run in GitHub Actions (`.github/workflows/mobile-apps.yml`): a debug APK for testing every time, and a signed
Google Play bundle (`.aab`) once the upload-key secrets exist (`ANDROID_UPLOAD_KEYSTORE_BASE64`, `ANDROID_UPLOAD_KEYSTORE_PASSWORD`,
`ANDROID_UPLOAD_KEY_ALIAS`, `ANDROID_UPLOAD_KEY_PASSWORD`). iOS is compiled for the simulator until the Apple Developer account exists.

Icons and splash screens: replace `assets/*.png` and run `npm run assets`.
