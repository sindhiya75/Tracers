# Tracers — Surveying, Mapping & Geospatial Solutions

A responsive multi-page static website for **Tracers**, showcasing surveying, mapping, GIS, drone, and IT/geospatial software services. Built with semantic HTML5, modern CSS3, and vanilla JavaScript—no build step or package installation required.

---

## Project Structure

```text
tracers/
├── index.html                  # Homepage (Hero, About, Services, Industries, Projects, Process, Contact)
├── land-survey.html            # Land Survey service page
├── dgps-survey.html            # DGPS Survey service page
├── drone-services.html         # Drone Services page
├── gis-services.html           # GIS Services page
├── it-services.html            # IT Services page
├── css/
│   ├── style.css               # Core styles, layout, typography, responsive/mobile rules
│   └── modules.css             # Service detail page styles and navigation dropdown
├── js/
│   ├── main.js                 # Mobile menu, footer year, video preferences, enquiry form handler
│   └── module.js               # Service page navigation dropdown interactions
├── images/
│   ├── hero.jpg                # Homepage hero image
│   ├── land-survey.jpg         # Land Survey card/hero image
│   ├── dgps-survey.jpg         # DGPS Survey card/hero image
│   ├── drone-services.jpg      # Drone Services card/hero image
│   ├── gis-services.jpg        # GIS Services card/hero image
│   ├── it-services.jpg         # IT Services card/hero image
│   └── mapping-view.jpg        # Project perspective / mapping visual
└── videos/
    └── VIDEO-INSTRUCTIONS.txt  # Specs for adding an optional aerial hero video (tracers-aerial.mp4)
```

---

## Key Features

- **Multi-Page Service Architecture**: Dedicated pages for *Land Survey*, *DGPS Survey*, *Drone Services*, *GIS Services*, and *IT Services* linked from the homepage and navigation dropdown.
- **Responsive Design & Accessibility**: Mobile navigation drawer (`<button class="menu-toggle">`), skip-to-content link, ARIA attributes, keyboard (`Escape`) support, and `prefers-reduced-motion` / `saveData` video checks.
- **Enquiry Form with Smart Fallback**: Submits `POST /api/enquiries` when hosted with a backend API; automatically falls back to opening a pre-filled WhatsApp enquiry (`+91 96983 08941`) when running locally or on static hosting.

---

## How to Run Locally

Because this is a static HTML/CSS/JS site, you can run it directly in a browser or serve it via a local HTTP server from the terminal.

### Option 1: Using Python (Recommended)

Open a terminal in the `tracers/` directory and run:

```bash
cd tracers
python -m http.server 8000
```

> On Windows, if `python` is not recognized, try `py -m http.server 8000`.

Then open your browser and visit:
```text
http://localhost:8000
```

### Option 2: Using Node.js (`npx serve`)

If you have Node.js installed, run:

```bash
cd tracers
npx serve . -p 8000
```

Then open `http://localhost:8000` in your browser.

### Option 3: Using VS Code Live Server

1. Open the `tracers/` folder in VS Code.
2. Install/use the **Live Server** extension and click **Go Live**, or right-click `index.html` and choose **Open with Live Server**.

### Option 4: Open Directly

You can also double-click `tracers/index.html` to open it directly via `file://` in your browser (note that running a local HTTP server via Options 1–3 is recommended for testing).

---

## Customization Notes

- **Images**: Replace files in `images/` keeping the same filenames (`hero.jpg`, `land-survey.jpg`, etc.).
- **Hero Video**: See `videos/VIDEO-INSTRUCTIONS.txt` for export guidelines if adding `videos/tracers-aerial.mp4`.
- **Contact & Enquiry Routing**: Update the phone number (`+91 96983 08941` / `919698308941`) and address in `index.html`, the service HTML pages, and `js/main.js` before production deployment.
