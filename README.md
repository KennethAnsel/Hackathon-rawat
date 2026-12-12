# Kenneth — SkillSphere

Practical, mentor-led skill cohorts for Indian college students. Pick a degree stream, open a sector, enroll in a four-week track, and follow your verification status and module progress, all in the browser.

Built with plain **HTML, CSS and JavaScript**. No frameworks, no build step, no Tailwind.

## Features

- **Degree explorer:** 6 degrees (BCA, B.Tech, MCA, BBA, B.Com, BA), 18 sectors and 36 tracks, with search and availability filters.
- **Syllabus modal:** mentor profile, week-by-week curriculum and prerequisites.
- **Enrollment workflow:** a validated form (name, email, student ID, Indian mobile number, consent) followed by a simulated verification: Received, ID check, Seat locked, Confirmed.
- **Waitlist:** full tracks open a short waitlist form instead.
- **My Learning:** enrollment records with reference IDs, timestamps, status tabs, search, copy-to-clipboard and a module checklist with progress.
- **Study bandwidth planner:** set weekly hours and see how your enrollments count against them.
- **Before vs After slider:** drag, use the arrow keys, or use the Before/After switch.
- **Polish:** cursor-following light beam, scroll-progress bar, toast notifications, light/dark theme, mobile drawer menu and accessible focus states.

## Getting started

No install needed.

1. Download or clone the repository.
2. Open `index.html` in a browser, or right-click it in VS Code and choose **Open with Live Server** (or click **Go Live**).

An internet connection is needed for the Google Fonts (Instrument Serif and Plus Jakarta Sans). Without one the page falls back to system fonts.

## Project structure

```
Hackathon-rawat/
├── index.html   # Page structure, dialogs and SVG icon sprite
├── style.css    # Design tokens (CSS variables), layout, themes, animations
├── script.js    # Catalogue data, state, validation, rendering, interactions
├── .gitignore
├── LICENSE
└── README.md
```

## How the demo data works

- On first load the app seeds **4 sample enrollment records** (verified, verifying, action needed, waitlisted) into `localStorage` under the key `kenneth:v4`.
- The theme choice is stored under `kenneth:theme`.
- Use **Reset Demo Data** in the footer to restore the sample records and default study budget.
- To start completely fresh, clear this site's data in your browser's developer tools.

## Form validation rules

| Field | Rule |
| --- | --- |
| Full name | Letters, spaces, `.` `'` `-`; 2 to 60 characters |
| College email | Standard email format |
| Student ID | 6 to 16 characters: letters, numbers, `/` or `-` |
| Mobile number | 10 digits starting with 6 to 9 |
| Study budget | 1 to 30 hours per week, in half-hour steps |

## Customising

- **Tracks, mentors and seats:** edit the `SEED` array at the top of `script.js`.
- **Colours and fonts:** change the CSS variables at the top of `style.css` (the `:root` and `[data-theme=light]` blocks).
- **Verification speed:** change the `2200` (milliseconds) delay in the `schedule` function in `script.js`.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari. Uses the native `<dialog>` element, CSS `clip-path`, `inert` and `backdrop-filter`.

## License

See [LICENSE](LICENSE).