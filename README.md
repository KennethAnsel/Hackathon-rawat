# SkillSphere

**Explore. Learn. Grow.** — A static web application for the **Winter 2026 Cohort Directory**, allowing learners to browse focused technical tracks, inspect syllabi, enroll with live seat tracking, and organize a personal study queue.

## Features

- **Course Catalog & Live Filtering**: Browse cohort tracks across *Systems & Code*, *Product Design*, *Data & Logic*, and *Technical Writing*. Filter by category or search in real time by track title, instructor, course ID, or category (press `/` to jump to search).
- **Syllabus Preview & Seat Ledger**: Open detailed module-by-module syllabi in a modal dialog and view capacity, duration, and enrollment status (`Open`, `Filling Fast`, `Full`, `Verifying`, `Enrolled`) in the cohort ledger.
- **Enrollment & Hold References**: Enroll or unenroll in tracks with simulated seat verification, hold reference codes (`HLD-XXXXXX`), and one-click clipboard copy.
- **My Learning Queue & Custom Goals**: Check off individual track modules, add custom learning goals with form validation (title, category, and target hours in 0.5-hour increments), track total committed hours, and reset demo data anytime.
- **Before & After Comparison Slider**: Drag or use keyboard arrow keys to compare an unstructured approach against your live queued study plan.
- **Persistent Client-Side State**: Enrollments, module progress, and custom goals persist in `localStorage` (`skillsphere:v1`), pre-seeded with starter records on first load.
- **Accessibility & Motion Support**: Includes a skip link, mobile navigation drawer with focus trapping, keyboard shortcuts, toast notifications, and `prefers-reduced-motion` support.

## Tech Stack

- **HTML5** (`index.html`)
- **CSS3** (`style.css`) — custom properties, glassmorphic dark UI, responsive layout, and Google Fonts (`Plus Jakarta Sans` & `Instrument Serif`)
- **Vanilla JavaScript** (`script.js`) — zero external runtime dependencies

## Project Structure

```text
.
├── index.html      # Page markup, navigation, catalog, dialogs, and toast container
├── style.css       # Design tokens, layout, components, and reduced-motion styles
├── script.js       # Course data, localStorage state, rendering, and UI interactions
├── LICENSE         # MIT License
├── README.md       # Project documentation
└── .gitignore      # Git ignore rules
```

## Getting Started

No build step or package installation is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/KennethAnsel/Hackathon-rawat.git
   cd Hackathon-rawat
   ```
2. Open `index.html` in your browser, or serve the directory locally with any static file server:
   ```bash
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080`.

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.
