# قائمة النظافة والتعقيم — Dr Peter Albair Clinic

Arabic and English, dark and light, phone first, works with no internet.
Every check can carry a photo; a photo doubles the points.

## Files
`index.html` (the app, no build step), `sw.js` (offline), `manifest.webmanifest`, `icon.svg`, `icon-180.png`, `icon-512.png`.

## Publish (2 minutes, GitHub web)
1. github.com → the `anothabite32-lab` account → new repository named **albair-check** (public).
2. Add file → Upload files → drop all six files at the root. Commit.
3. Settings → Pages → Source: Deploy from a branch → main / root → Save.
4. About a minute later: **https://anothabite32-lab.github.io/albair-check/**

## First run
Everyone's PIN is `1234`. Change them: log in as Dr Peter → gear → الموظفين → تعديل.
Area names can be renamed in settings, in either language.

## What it does
- Two chairs, each with its own track: chair before the patient, chair after, counter, contra-angle and side table, X-ray. Floor and sterilisation room are shared.
- 46 checks a day. A check with a photo is 2 points, without is 1. +2 for a finished area, +5 for a complete day.
- Supervisor view: today, this week, the month (points, days, how many checks carried a photo), a running year total, and a printable A4 monthly report.
- "مش قادر" records why a step was not done, with no points. That list is the shopping list.

## Limits
Data lives on the device it was recorded on: there is no server. One shared clinic device
(a tablet at the sterilisation room) is the intended setup. Backup exports everything as JSON.
