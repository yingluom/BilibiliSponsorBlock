# Firefox review and build instructions

BilibiliSponsorBlock Community is the unofficial, GPL-3.0 community fork of hanydd/BilibiliSponsorBlock. The Firefox version has its own add-on ID, and Firefox controls updates for the AMO version.

## Rebuild the submission

Use Node.js 24.22.3 and npm 11.6.2 with the included lockfile. From the project root, run:

```sh
npm ci
npm run build:firefox
cp LICENSE LICENSE-APPSTORE.txt dist/
npx web-ext lint --source-dir dist
npx web-ext build --source-dir dist --filename Firefox-Segment-Navigator-1.0.0.zip
```

The top-level files in `dist/` form the add-on ZIP. Webpack compiles the TypeScript and bundles the dependencies from the lockfile. The shipped sources include everything needed apart from those registry dependencies. No credentials, database or external build service are required. Source, upstream attribution and license are also available in the public GitHub repository.

## Test the add-on

1. Load the unpacked Firefox build or the ZIP as a temporary add-on. Test with Firefox 140 or later.
2. Open `https://www.bilibili.com/video/BV1fVySYpEtH/?t=47`. From 47 seconds, play through about 51 seconds. The default service supplies a sponsor segment ending around 65 seconds. The add-on should skip it and display a notice.
3. Open Settings to find the optional community contribution permission. Without this permission the add-on still fetches skip segments and skips locally. Firefox controls optional skip reports in the browser permissions UI. Use the options and read-only lookup when testing against the live service to avoid creating public submissions.
4. When checking the remaining HTML-assignment linter warnings, see the packaged locale catalog rendering in `src/utils/setup.ts` and the static/UI rendering code bundled with the add-on. The Firefox build uses the native ResizeObserver and the browser's globalThis.

See FIREFOX-PRIVACY.md for the add-on's data practices.
