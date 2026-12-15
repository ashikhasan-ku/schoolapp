# School app concept

A clickable concept for a connected school app: one mobile app (parent mode and staff mode) and a web admin panel. Every screen uses fictional sample data. The demo is pinned to Monday 18 January 2027, so all screens tell the same story.

Live site: https://schoolapp.ashikhasan-work.workers.dev/ (hosted on Cloudflare Workers).

## Demo tips (January 2027)

- **Live bus:** sign in to staff mode as *Transport staff* (Demo › role chip on the sign-in screen), tap **Start trip**, then open the parent **Bus** screen in the same browser. The bus moves along Route 4 on an OpenStreetMap map, checkpoint by checkpoint (about 25 seconds per stop). It is demo-live: both screens share the browser's storage, no server. **Reset for the next demo** clears it.
- **Modules:** switches on Admin › Plan and modules are remembered in the browser. A module that is off disappears from parent mode, staff mode and the admin menu; opening its screen directly shows a "switched off" card.
- **Back arrows** return to the screen you came from. Admin pages get a **Menu** button on phone-width screens.
- The phone frame clock reads 3:20, matching the afternoon story on the parent screens.

## Folders

| Folder | What it holds |
|---|---|
| `site/` | The website people open. Cloudflare publishes this folder (settings in `wrangler.jsonc`). |
| `design/` | The source screens (one `.dc.html` file per screen) and `canvas.json`, the board layout used in the design canvas. |
| `tools/` | The start page, the phone-frame viewer, the screen list and the build script. |

## Making a change

1. Edit the screen in `design/`, or the start page and screen list in `tools/`.
2. Run `python3 tools/build_site.py` to rebuild `site/`.
3. Commit and push to `main`. When the Cloudflare Worker is connected to this GitHub repo, it publishes the new version within about a minute.

## Screens

- **Parent mode (22):** sign in, home, emergency alert, messages, chat, calendar, pay fees, payment status, fees, services, attendance, homework, results, routine, meals, notices, safe pickup, leave, feedback, bus, meetings, settings.
- **Staff mode (10):** sign in (a teacher who is also a parent), today, attendance exceptions from the gate scanner, messages, homework, marks (typed or Excel), leave, class notice and diary, meeting slots, transport staff trip screen (one per bus: start and end the trip, checkpoint notes). Teachers never see fees or payments.
- **Admin panel (21):** sign in, dashboard, emergency alert, communication (with the office inbox), notices, class photos, students and families, attendance from gate scanners (with absence reasons), homework, safe pickup, results (Excel import), routine (Excel import) and calendar, events, meals, fee collection, fee setup, transport (with trip log and delays), feedback, approvals, roles and access, plan and modules.
- **Overview (3):** system overview, how every feature connects, design rules.

## One app, modules per school

Everyone installs the same app and signs in with their phone number. The app opens in parent mode, staff mode or both, depending on the person's roles. Staff features come in modules that each school switches on (Teacher tools, Transport, Safe pickup, Meals, Online fee payment). The admin page **Plan and modules** shows what each module adds. Homework can be posted from the admin panel even without Teacher tools.

## Import, don’t type

Attendance comes from the school’s fingerprint or ID card scanners, so people only decide the exceptions. The routine and all results are imported from Excel templates, with a check screen that flags only the rows that need a fix.

## Design system (December 2026 refresh)

- **Type:** the system font on Apple devices (SF Pro) and Inter elsewhere, with Hind Siliguri for Bangla. Weights 400, 500, 600, and 700 for large titles only. Nothing below 12px.
- **Colour:** neutral greys (`#1D1D1F` text, `#6E6E73` secondary, `#F6F6F9` background, white cards), one indigo accent `#4F46E5`, and red, green, amber and rose only for meaning.
- **Surfaces:** white cards with soft shadows instead of borders, 14 to 24px corners, an iOS-style translucent tab bar, monogram avatars and sentence-case labels.
- **Demo frame:** a modern phone frame that scales to fit any screen.
- **Motion (`design/motion.js`, loaded by every screen):** slide between pages, cards rising in, brief shimmer placeholders on main screens, confirmation toasts, count-up numbers on admin dashboards, filling progress bars, a pulsing live dot, the bus gliding along its route, and short forms rising like sheets. All of it is 150 to 900 ms, has no bounce, and switches off when the device asks for reduced motion. It never changes what a screen does.

## Dark mode and Bangla

- `design/theme.css` holds colour tokens (`--b…` backgrounds, `--t…` text, `--l…` borders). Light values match the original colours; dark values sit under `html[data-theme=dark]`.
- `design/prefs.js` stores the choice in the browser (`sd-theme`, `sd-lang`) and applies it on every screen.
- Switches: the phone viewer sidebar (Appearance and Language), the admin sidebar button, the start page button, the parent Settings screen and the বাংলা button on parent Home.
- Bangla is demo-level: parent screens (Home, Services, Attendance, Homework, Pay, Bus and the tab bar) switch to Bangla with Bangla digits. Staff and admin stay in English.

## Class photos and badges

- `design/photos/` holds illustrated class photos (SVG, gently animated, motion stops for reduced-motion users). Regenerate with `python3 tools/make_photos.py`.
- Parents open the album from the Home feed (`XPhotos`): grid, full-screen viewer, "Say thanks".
- Unread counts match the sample data: parent tabs Messages 3 · Calendar 1 · Fees 1, bell 3; staff Messages 2; admin menu Communication 2 · Attendance 4 · Fees 6 · Students and families 1 · Feedback 3 · Approvals 2.

## App look (Dec 2026)

- Three type sizes: phone 18 / 15 / 13, admin 20 / 14 / 12, plus one display size (28) for big numbers. Device font (SF, Segoe UI, Roboto); Hind Siliguri for Bangla. `tools/type_scale.py`.
- About ten colours: indigo accent, red for urgent, green for done, neutrals. `tools/palette.py` points every colour token in `design/theme.css` at one of these.
- Flat, full-width white sections with a sticky app bar instead of floating cards (`tools/flatten.py` marks them; the look is in `theme.css`).
- Material Symbols (Rounded) icons, filled on the current tab. `tools/material_icons.py`.
- Illustrated profile pictures that blink, instead of initials: `design/avatars/`, made by `tools/make_avatars.py`. Screens mark a picture with `data-avatar="Full Name"`; `prefs.js` fills it in. Offices use an icon.
- Notifications inbox (`XNotifications`) behind the bell; read state is kept in the browser (`sd-read`) and the bell count follows it.
- Bottom-sheet pickers replace dropdowns on phone forms (`.sd-sheet` in `theme.css`).
- Demo-only controls (trip stage, payment result, staff bus role, admin gate scan) carry `data-demo` and stay hidden until the presenter taps the Demo chip, or sets "Demo controls" in the phone viewer.
- An offline banner appears when the device loses its connection.
- Bangla covers parent screens in full sentences (`tools/bn_more.json` is merged into `prefs.js`); a line that can't be fully translated stays in English rather than mixing languages.
- Admin: flat panels with a hairline, smaller corners, Material icons in the menu.

## Going back to an earlier version

The version before the one-app changes is kept on the branch `v1-before-changes`.
