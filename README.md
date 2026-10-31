# Vansika R K | Creative Designer & Developer Portfolio

A modern, responsive, component-based personal portfolio website designed to showcase a creative foundation in **UI/UX Design** and practical technical expertise in **Frontend and Full Stack Web Development**. Built cleanly with **HTML5, CSS3, and Vanilla JavaScript** featuring dynamic section loading, custom pastel light and dark themes, mobile-friendly navigation, and smooth scroll animations.

---

## 📁 Project Architecture & Folder Structure

```
My_Portfolio-/
│
├── index.html                      # Main entry point with dynamic section placeholders
├── README.md                       # Comprehensive documentation & setup instructions
├── settings.json                   # VS Code Live Server configuration
├── style.css                       # Root forwarder importing css/style.css
│
├── sections/                       # Modular HTML section components
│   ├── navbar.html                 # Top navigation with centered links, theme toggle & hamburger
│   ├── hero.html                   # Professional introduction, profile picture & action buttons
│   ├── about.html                  # Background, education (B.E. CSE, 8.38 CGPA) & design/dev vision
│   ├── skills.html                 # 9 categorized technical & creative skill cards
│   ├── soft-skills.html            # Core professional qualities grounded in resume workflows
│   ├── experience.html             # Training & learning experience (NoviTech & Internship Studio)
│   ├── projects.html               # Featured full-stack projects: OJS (Ongoing) & TileSoft (Final-Year)
│   ├── contact.html                # Contact information, email, phone & social profiles
│   └── footer.html                 # Copyright & footer branding
│
├── assets/                         # Static assets
│   ├── images/
│   │   ├── profile.jpeg            # Professional profile photo
│   │   └── profile1.jpeg           # Alternative profile image
│   │
│   └── documents/
│       ├── VANSIKA R K_RESUME.pdf  # Primary resume source of truth
│       └── resume.pdf              # Synchronized direct resume link
│
├── css/
│   └── style.css                   # Centralized CSS variables, glassmorphic cards, responsive queries
│
└── js/
    └── script.js                   # Dynamic section loader, theme management & mobile navigation
```

---

## 🚀 How to Run the Project (VS Code Live Server)

Because individual HTML sections are loaded dynamically using the Vanilla JavaScript `fetch()` API, modern browsers enforce CORS security policies that restrict `fetch()` requests over the `file://` protocol.

Running the project with a local development server such as **VS Code Live Server** is recommended.

### Method 1: Using VS Code Live Server (Recommended)
1. Open the project folder in **Visual Studio Code**.
2. Install the **Live Server** extension by Ritwick Dey from the Extensions Marketplace (`Ctrl+Shift+X` and search for `Live Server`).
3. Right-click `index.html` in the file explorer and click **"Open with Live Server"**, or click the **"Go Live"** button in the bottom status bar.
4. Your default browser will automatically open:
   ```
   http://127.0.0.1:5501/index.html
   ```

### Method 2: Using Any Simple Local HTTP Server
If using a terminal or command prompt:

- **Node.js (`npx serve`)**:
  ```bash
  npx serve .
  ```
- **Python 3**:
  ```bash
  python -m http.server 5501
  ```
Then visit `http://localhost:5501` in your browser.

---

## 🎨 Professional Positioning & Key Highlights

### 1. Primary Identity
- **Title**: Creative Designer & Developer
- **Focus**: Bridging user-centered UI/UX design (wireframing, prototyping, visual hierarchy, typography) with robust full-stack engineering (React.js, TypeScript, Node.js, Express.js, PostgreSQL, Three.js).

### 2. Education & Academic Background
- **Degree**: B.E. Computer Science and Engineering (2022–2026)
- **Institution**: Mangayarkarasi College of Engineering, Madurai
- **CGPA**: 8.38

### 3. Featured Projects
- **Online Journal Management System (OJS)** *(Ongoing)*: A full-stack academic journal management platform developed with React.js, TypeScript, Node.js, Express.js, PostgreSQL, and TypeORM.
- **TileSoft — ERP & E-Commerce System** *(Final-Year Project)*: A specialized industry ERP and e-commerce application featuring React.js, Node.js, Express.js, PostgreSQL, and interactive 3D tile visualization using Three.js.

### 4. Training & Practical Exposure
- **Full Stack Development** | *NoviTech Pvt. Ltd.* (Online Training)
- **UI/UX Internship** | *Internship Studio* (Online Training)

---

## 🧪 Testing and Verification
- **Dynamic Loading**: All 9 section files are fetched in parallel and injected seamlessly.
- **Dark Theme**: CSS variables adapt effortlessly between pastel light and deep dark theme with persistence in `localStorage`.
- **Navigation**: Desktop centered menu and mobile hamburger dropdown menu toggle smoothly and close on outside click or link click.
- **Links & Assets**: Functional `mailto:`, `tel:`, LinkedIn, GitHub, and resume download links.
