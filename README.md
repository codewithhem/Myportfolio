# Hem Shukla — Full Stack & AI Developer Portfolio

Interactive 3D WebGL portfolio built with **Three.js**, **GSAP**, and a hardened **Express.js** backend featuring a **Gemini-powered AI Assistant**.

---

## Project Structure

```
hem porfolio/
├── frontend/                              # Static frontend (HTML, CSS, modular JS, assets)
│   ├── index.html                         # Main page with numbered Section Directory comments
│   ├── css/
│   │   ├── main.css                       # Core Tailwind & Three.js/GSAP layout engine
│   │   └── style.css                      # Custom theme tokens, AI chat, certificates & footer styles
│   ├── js/
│   │   ├── init-guard.js                  # Early scroll-position guard before paint (CSP-safe)
│   │   ├── config.js                      # Profile metadata, projects & social link config
│   │   ├── main.js                        # Lenis smooth scroll, magnetic cursor & audio toggle
│   │   ├── home.js                        # 3D curved cylinder gallery, matrix & cosmic shader
│   │   ├── about-window.js                # Readable module: 3D About door reveal & HackBhoomi lightbox
│   │   ├── lightbox-modal-RnICpB5I.js     # GSAP, ScrollTrigger & reusable image lightbox modal
│   │   ├── contact.js                     # Contact form modal & /api/contact submission handler
│   │   └── chat.js                        # AI Assistant ("Hem Shukla • AI Assistant") UI widget
│   └── assets/
│       ├── avatar.jpg                     # Cropped HackBhoomi trophy portrait avatar
│       ├── hackbhoomi-trophy.jpg          # Full-resolution HackBhoomi 2.0 winning photo
│       ├── Hem_Shukla_Resume.pdf          # Downloadable resume PDF
│       ├── audio/ambient.mp3              # Ambient background soundscape
│       ├── certificates/                  # Internship offer letter & 4 verified certificate PDFs
│       ├── icons/namaste-icon.svg         # Namaste door emblem
│       └── projects/                      # Custom SVG artwork for TravelBharat, Silent SOS & IoT
│
├── backend/                               # Hardened Express.js API server
│   ├── server.js                          # Static server, security headers, rate limiters & routes
│   ├── middleware/
│   │   └── security.js                    # Strict CSP, CORS, security headers & escaping helpers
│   ├── data/
│   │   └── assistantProfile.js            # Verified knowledge base for the AI Assistant
│   ├── services/
│   │   └── aiTwinService.js               # Gemini API client, prompt-injection guard & fallback
│   ├── routes/
│   │   ├── chat.js                        # POST /api/chat endpoint
│   │   └── contact.js                     # POST /api/contact + protected GET /api/contact
│   ├── .env.example                       # Sample environment variables template
│   └── package.json                       # express, cors, dotenv, nodemailer
│
├── package.json                           # Root npm scripts (npm start / npm run dev)
├── vercel.json                            # Vercel deployment config
├── netlify.toml                           # Netlify static hosting config
└── README.md                              # Project documentation
```

---

## Run Locally

1. Install backend dependencies (first time only):
   ```bash
   npm run install:backend
   ```
2. Copy `backend/.env.example` to `backend/.env` and add your keys (`GEMINI_API_KEY` optional — built-in contextual fallback works even without a key).
3. Start the server:
   ```bash
   npm start
   ```
4. Open `http://localhost:5000` in your browser.

---

## How to Customize Content Easily

- **About / Bio / Links / Achievements (`frontend/index.html`):**
  Every section is labeled in the top **Portfolio Sections Directory** inside `frontend/index.html` (`#intro`, `#approach`, `#how-i-work`, `#experience`, `#projects`, `#achievements`, `#about`, `#colophon`, `#nbk-contact-modal`).
- **3D About Doors & Trophy Lightbox (`frontend/js/about-window.js`):**
  Cleanly separated from minified WebGL bundles—adjust scroll thresholds, door animations, or trophy captions directly here.
- **AI Assistant Knowledge (`backend/data/assistantProfile.js` & `frontend/js/config.js`):**
  Update skills, projects, certificates, LinkedIn (`www.linkedin.com/in/hem-shukla`), or GitHub (`https://github.com/codewithhem`) without touching chat or security logic.
- **Certificates & Resume (`frontend/assets/certificates/` & `frontend/assets/Hem_Shukla_Resume.pdf`):**
  Replace PDFs keeping the same filenames or update their `<a href="...">` links in `#experience` / `#achievements`.
