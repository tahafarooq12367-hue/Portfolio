# 🚀 Portfolio Website Development Plan
### Step-by-Step Guide — Human-Controlled, AI-Assisted

> **Philosophy:** You are the architect. AI is your tool. Every step is designed so you understand what you're building, why it's built that way, and how to change anything manually at any time.

---

## 📋 Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack Decision](#2-tech-stack-decision)
3. [Project Setup](#3-project-setup)
4. [Phase 1 — Homepage](#4-phase-1--homepage)
5. [Phase 2 — About Page](#5-phase-2--about-page)
6. [Phase 3 — Projects / Portfolio Page](#6-phase-3--projects--portfolio-page)
7. [Phase 4 — Skills Section](#7-phase-4--skills-section)
8. [Phase 5 — Contact Page](#8-phase-5--contact-page)
9. [Phase 6 — Backend (Contact Form + API)](#9-phase-6--backend-contact-form--api)
10. [Phase 7 — CMS / Easy Content Updates](#10-phase-7--cms--easy-content-updates)
11. [Phase 8 — Deployment](#11-phase-8--deployment)
12. [How to Update Anything Manually](#12-how-to-update-anything-manually)
13. [AI Usage Guide — Stay in Control](#13-ai-usage-guide--stay-in-control)
14. [Folder Structure Reference](#14-folder-structure-reference)

---

## 1. Project Overview

Your portfolio website will have these goals:

- **Show who you are** — Name, headline, photo, personality
- **Show what you can do** — Skills, tools, technologies
- **Show what you've built** — Projects with images, descriptions, links
- **Let people reach you** — Working contact form
- **Be fully yours** — You can update text, images, colors anytime without touching complex code

**Pages to Build (in order):**

| Phase | Page | Priority |
|-------|------|----------|
| 1 | Homepage | 🔴 First |
| 2 | About | 🟠 Second |
| 3 | Projects | 🟡 Third |
| 4 | Skills | 🟢 Fourth |
| 5 | Contact | 🔵 Fifth |

---

## 2. Tech Stack Decision

### Frontend (What Users See)
- **HTML5** — Structure of your pages
- **CSS3 + Tailwind CSS** — Styling and layout (easy to customize)
- **JavaScript (Vanilla or React)** — Interactivity

> **Recommendation for beginners:** Start with plain HTML + CSS + JS. Graduate to React later when you're comfortable.

### Backend (Server Logic)
- **Node.js + Express** — For handling your contact form
- **Nodemailer** — To send emails from the contact form

### Content Management
- **JSON files** — Store your projects, skills, info in simple text files you can edit like a document

### Deployment
- **Frontend:** Vercel or Netlify (free, drag and drop)
- **Backend:** Railway or Render (free tier available)

### Why This Stack?
- No complicated setup
- Completely free to host
- You can change any text by editing a simple file
- Huge community — easy to find help

---

## 3. Project Setup

### Step 3.1 — Install Required Tools

```bash
# 1. Install Node.js from https://nodejs.org (LTS version)
# Verify installation:
node --version
npm --version

# 2. Install VS Code from https://code.visualstudio.com
# Recommended extensions:
# - Prettier (auto-formats code)
# - Live Server (preview your site instantly)
# - GitLens (track your changes)
```

### Step 3.2 — Create Your Project Folder

```bash
# Create main project folder
mkdir my-portfolio
cd my-portfolio

# Create frontend and backend folders
mkdir frontend
mkdir backend

# Inside frontend, create structure
cd frontend
mkdir css js images pages data
```

### Step 3.3 — Initialize Git (Version Control)

```bash
# Inside your project folder
git init
git add .
git commit -m "Initial project setup"
```

> **What is Git?** It saves snapshots of your work. If you break something, you can go back in time. Think of it like "Save Game" in a video game.

### Step 3.4 — Create a GitHub Account

Go to [github.com](https://github.com), create a free account, and create a new repository called `my-portfolio`. Follow their instructions to link your local folder to GitHub.

**How to update manually:**
- To save your progress anytime: `git add . && git commit -m "your message" && git push`

---

## 4. Phase 1 — Homepage

This is the MOST important page. It's the first thing visitors see.

### What the Homepage Should Have:
1. **Navigation Bar** — Logo/name + links to other pages
2. **Hero Section** — Your name, tagline, photo, and CTA button
3. **Brief Intro** — 2-3 sentences about you
4. **Featured Projects Preview** — Show 2-3 best projects
5. **Skills Preview** — Icons/tags of your main skills
6. **Footer** — Social links, copyright

---

### Step 4.1 — Create the HTML Structure

Create the file: `frontend/index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Your Name | Portfolio</title>
  <link rel="stylesheet" href="css/style.css" />
  <!-- Tailwind CSS via CDN (no installation needed) -->
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>

  <!-- NAVBAR -->
  <nav id="navbar">
    <!-- Your navigation links go here -->
  </nav>

  <!-- HERO SECTION -->
  <section id="hero">
    <!-- Your name, photo, tagline go here -->
  </section>

  <!-- ABOUT PREVIEW -->
  <section id="about-preview">
    <!-- Short intro text goes here -->
  </section>

  <!-- FEATURED PROJECTS -->
  <section id="featured-projects">
    <!-- 2-3 project cards go here -->
  </section>

  <!-- SKILLS PREVIEW -->
  <section id="skills-preview">
    <!-- Skill tags or icons go here -->
  </section>

  <!-- FOOTER -->
  <footer id="footer">
    <!-- Social links and copyright -->
  </footer>

  <script src="js/main.js"></script>
</body>
</html>
```

> **Explanation:** Each `<section>` is a clearly labeled block. You can find any section by its `id` and change only that part without touching the rest.

---

### Step 4.2 — Create Your Data File (Your Content Lives Here)

Create the file: `frontend/data/content.json`

```json
{
  "personal": {
    "name": "Your Full Name",
    "title": "Frontend Developer | UI Designer",
    "tagline": "I build beautiful, fast websites that people love to use.",
    "email": "you@email.com",
    "location": "Your City, Country",
    "profileImage": "images/profile.jpg",
    "resumeLink": "files/your-resume.pdf"
  },
  "social": {
    "github": "https://github.com/yourusername",
    "linkedin": "https://linkedin.com/in/yourusername",
    "twitter": "https://twitter.com/yourusername"
  },
  "about": {
    "bio": "Write 2-3 sentences about yourself here. What do you do? What are you passionate about? What makes you different?",
    "shortBio": "One sentence version for the homepage."
  }
}
```

**How to update manually:**
- Open `data/content.json` in VS Code
- Change the text between the `"quotes"`
- Save the file — changes reflect automatically
- To change your photo: replace `images/profile.jpg` with your new image (keep the same filename)

---

### Step 4.3 — Style Your Homepage

Create the file: `frontend/css/style.css`

```css
/* === GLOBAL SETTINGS === */
/* Change these variables to restyle your ENTIRE site at once */
:root {
  --primary-color: #6C63FF;     /* Main accent color — change this! */
  --secondary-color: #FF6584;   /* Secondary accent */
  --bg-color: #0F0F0F;          /* Page background */
  --text-color: #FFFFFF;        /* Main text */
  --text-muted: #A0A0A0;        /* Lighter text */
  --card-bg: #1A1A2E;           /* Card backgrounds */
  --font-main: 'Inter', sans-serif;
  --border-radius: 12px;
}

/* To change your color theme: just edit the hex values above */

/* === NAVBAR === */
#navbar {
  position: fixed;
  top: 0;
  width: 100%;
  padding: 1rem 2rem;
  background: rgba(15, 15, 15, 0.9);
  backdrop-filter: blur(10px);
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* === HERO SECTION === */
#hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 6rem 2rem 2rem;
  background: var(--bg-color);
}

.hero-title {
  font-size: clamp(2rem, 5vw, 4rem); /* Scales with screen size */
  font-weight: 800;
  color: var(--text-color);
}

.hero-subtitle {
  color: var(--primary-color);
  font-size: clamp(1rem, 2.5vw, 1.5rem);
}

/* === PROJECT CARDS === */
.project-card {
  background: var(--card-bg);
  border-radius: var(--border-radius);
  padding: 1.5rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid rgba(108, 99, 255, 0.2);
}

.project-card:hover {
  transform: translateY(-5px);  /* Cards lift on hover */
  box-shadow: 0 20px 40px rgba(108, 99, 255, 0.2);
}
```

**How to update manually:**
- **To change colors:** Edit the `:root` section — change the hex color codes
- **To change fonts:** Change `--font-main` value and update the Google Fonts import
- **To adjust card style:** Edit the `.project-card` block

---

### Step 4.4 — Add Interactivity

Create the file: `frontend/js/main.js`

```javascript
// === LOAD CONTENT FROM JSON FILE ===
// This function reads your content.json and fills in the page automatically
async function loadContent() {
  try {
    const response = await fetch('data/content.json');
    const data = await response.json();
    
    // Fill in your name
    document.getElementById('hero-name').textContent = data.personal.name;
    
    // Fill in your tagline
    document.getElementById('hero-tagline').textContent = data.personal.tagline;
    
    // Fill in your profile image
    document.getElementById('profile-img').src = data.personal.profileImage;
    
  } catch (error) {
    console.error('Could not load content:', error);
  }
}

// Run when page loads
loadContent();

// === SMOOTH SCROLL FOR NAVIGATION ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// === NAVBAR HIDE/SHOW ON SCROLL ===
let lastScrollY = 0;
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > lastScrollY) {
    navbar.style.top = '-80px'; // Hide on scroll down
  } else {
    navbar.style.top = '0'; // Show on scroll up
  }
  lastScrollY = window.scrollY;
});
```

**How to update manually:**
- To add a new interactive feature: add a new function in this file
- To change the scroll behavior: edit the scroll event listener section
- Comments in the file explain what each block does

---

## 5. Phase 2 — About Page

Create: `frontend/pages/about.html`

### What to Include:
- Larger profile photo
- Full bio (3-5 paragraphs)
- Your journey / story
- Values and work style
- Download Resume button

### How to Update Your Bio:
Open `data/content.json`, find the `"about"` section, and update the `"bio"` field. Your page reads from this file automatically.

To update your resume:
1. Export your resume as PDF
2. Name it `your-resume.pdf`
3. Put it in `frontend/files/` folder
4. The download button will automatically link to it

---

## 6. Phase 3 — Projects / Portfolio Page

Create: `frontend/data/projects.json`

```json
{
  "projects": [
    {
      "id": 1,
      "title": "Project Name",
      "description": "What this project does in 2-3 sentences.",
      "longDescription": "Full description for the project detail page.",
      "image": "images/projects/project1.jpg",
      "tags": ["React", "Node.js", "MongoDB"],
      "liveUrl": "https://yourproject.com",
      "githubUrl": "https://github.com/you/project",
      "featured": true,
      "year": "2024"
    },
    {
      "id": 2,
      "title": "Another Project",
      "description": "Description here.",
      "image": "images/projects/project2.jpg",
      "tags": ["HTML", "CSS", "JavaScript"],
      "liveUrl": "",
      "githubUrl": "https://github.com/you/project2",
      "featured": false,
      "year": "2024"
    }
  ]
}
```

**How to add a new project manually:**
1. Open `data/projects.json`
2. Copy one of the existing project blocks (from `{` to `},`)
3. Paste it after the last project, inside the `"projects"` array
4. Update all the fields with your new project info
5. Add your project image to `images/projects/` folder
6. Save — your new project appears automatically

**How to remove a project:**
1. Open `data/projects.json`
2. Delete the entire block for that project (from `{` to `}`)
3. Make sure commas between remaining projects are correct

---

## 7. Phase 4 — Skills Section

Create: `frontend/data/skills.json`

```json
{
  "categories": [
    {
      "name": "Frontend",
      "skills": [
        { "name": "HTML/CSS", "level": 90, "icon": "html5" },
        { "name": "JavaScript", "level": 80, "icon": "javascript" },
        { "name": "React", "level": 70, "icon": "react" }
      ]
    },
    {
      "name": "Backend",
      "skills": [
        { "name": "Node.js", "level": 65, "icon": "nodejs" },
        { "name": "Python", "level": 60, "icon": "python" }
      ]
    },
    {
      "name": "Tools",
      "skills": [
        { "name": "Git & GitHub", "level": 85, "icon": "git" },
        { "name": "Figma", "level": 75, "icon": "figma" }
      ]
    }
  ]
}
```

**How to update manually:**
- To change skill level: update the `"level"` number (0-100)
- To add a skill: copy a skill line and paste it inside the relevant category
- To add a category: copy an entire category block and paste it after the last one

---

## 8. Phase 5 — Contact Page

Create: `frontend/pages/contact.html`

### What to Include:
- Contact form (Name, Email, Subject, Message)
- Your social media links
- Optional: Email address displayed

### The Contact Form HTML:

```html
<form id="contact-form">
  <div class="form-group">
    <label for="name">Your Name</label>
    <input type="text" id="name" name="name" required placeholder="John Doe" />
  </div>
  
  <div class="form-group">
    <label for="email">Your Email</label>
    <input type="email" id="email" name="email" required placeholder="john@email.com" />
  </div>
  
  <div class="form-group">
    <label for="subject">Subject</label>
    <input type="text" id="subject" name="subject" required placeholder="Project Collaboration" />
  </div>
  
  <div class="form-group">
    <label for="message">Message</label>
    <textarea id="message" name="message" rows="6" required placeholder="Tell me about your project..."></textarea>
  </div>
  
  <button type="submit" class="btn-primary">Send Message</button>
  <div id="form-status"></div> <!-- Shows success/error message -->
</form>
```

---

## 9. Phase 6 — Backend (Contact Form + API)

This is the server side — it receives your form and sends you an email.

### Step 9.1 — Setup Node.js Backend

```bash
cd backend
npm init -y
npm install express nodemailer cors dotenv
```

### Step 9.2 — Create Environment File

Create: `backend/.env`

```
PORT=3000
EMAIL_USER=your.email@gmail.com
EMAIL_PASS=your_app_password_here
RECIPIENT_EMAIL=where_to_receive@gmail.com
```

> **IMPORTANT:** Never share this file. Add `.env` to your `.gitignore` file so it never gets uploaded to GitHub.

### Step 9.3 — Create the Server

Create: `backend/server.js`

```javascript
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// === EMAIL CONFIGURATION ===
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// === CONTACT FORM ENDPOINT ===
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;
  
  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Please fill all required fields' });
  }
  
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.RECIPIENT_EMAIL,
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <h3>New message from your portfolio</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    });
    
    res.json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send message. Please try again.' });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**How to update manually:**
- To change the email template: edit the `html` section inside `sendMail()`
- To add more form fields: add them to the destructuring line and email template
- To change the recipient: update `RECIPIENT_EMAIL` in your `.env` file

---

## 10. Phase 7 — CMS / Easy Content Updates

You don't need a complicated CMS. Your JSON files ARE your CMS.

### Summary of What to Edit for Common Changes:

| What to Change | File to Edit | What to Update |
|---------------|--------------|----------------|
| Your name, title | `data/content.json` | `personal.name`, `personal.title` |
| Your bio | `data/content.json` | `about.bio` |
| Your photo | `images/profile.jpg` | Replace the file (keep same name) |
| Add a project | `data/projects.json` | Add new project block |
| Update skills | `data/skills.json` | Change `level` or add entries |
| Social links | `data/content.json` | `social.github`, `social.linkedin` |
| Colors | `css/style.css` | `:root` variables |
| Resume | `files/your-resume.pdf` | Replace the PDF file |

---

## 11. Phase 8 — Deployment

### Frontend — Deploy to Netlify (Free)

1. Go to [netlify.com](https://netlify.com) and sign up
2. Click "Add new site" → "Import from Git"
3. Connect your GitHub and select your portfolio repo
4. Set build settings:
   - **Base directory:** `frontend`
   - **Build command:** (leave empty for plain HTML)
   - **Publish directory:** `frontend`
5. Click Deploy — Your site is live in 2 minutes!

**Your live URL will be:** `yourname.netlify.app`
**Custom domain:** You can add your own domain name in Netlify settings.

### Backend — Deploy to Render (Free)

1. Go to [render.com](https://render.com) and sign up
2. Click "New" → "Web Service"
3. Connect your GitHub repo
4. Settings:
   - **Root directory:** `backend`
   - **Build command:** `npm install`
   - **Start command:** `node server.js`
5. Add your environment variables (from `.env` file) in Render's dashboard
6. Deploy!

**After deployment:**
- Update your frontend contact form to send to your Render URL instead of `localhost`

---

## 12. How to Update Anything Manually

### Changing Text Content
1. Open the relevant JSON file in VS Code
2. Find the text you want to change (use Ctrl+F to search)
3. Update the text between the quotes
4. Save (Ctrl+S)
5. Refresh your browser — changes appear immediately

### Changing Images
1. Prepare your new image (JPG or PNG)
2. Rename it to match the existing filename (e.g., `profile.jpg`)
3. Copy it into the correct images folder
4. Confirm in browser — image updates automatically

### Changing Colors
1. Open `css/style.css`
2. Find the `:root` section at the top
3. Change the hex color code (e.g., `#6C63FF` → `#FF5733`)
4. Save and refresh — entire site updates

### Adding a New Page
1. Copy an existing page file (e.g., `about.html`)
2. Rename it (e.g., `blog.html`)
3. Clear the main content area and add your new content
4. Add a link to it in your navbar

### Updating the Navbar Links
Find the `<nav>` section in any HTML file and update the `href` values and link text.

---

## 13. AI Usage Guide — Stay in Control

Use AI to assist, not to replace your thinking.

### Good Ways to Use AI:

| Task | How to Use AI |
|------|--------------|
| Generate a starter HTML section | "Write me a hero section for a portfolio with a photo on left and text on right" |
| Debug CSS | "This CSS isn't centering my div. Here's my code: [paste code]. What's wrong?" |
| Write JSON structure | "Write a JSON structure for a project with title, description, image, tags, and URLs" |
| Improve code | "Here's my JavaScript function: [paste code]. How can I make it cleaner?" |
| Explain something | "Explain what `position: fixed` does in CSS" |

### Things You Should Always Do Yourself:

- Decide what content goes on each page
- Choose your color scheme and typography
- Decide which projects to show
- Write your bio and tagline
- Test on mobile and desktop
- Review every piece of AI-generated code before using it

### Rule of Thumb:
> **Ask AI for a draft. Review it. Understand it. Then use it.**

If you don't understand a piece of code AI gave you, ask it to explain it line by line before putting it in your project.

---

## 14. Folder Structure Reference

```
my-portfolio/
│
├── frontend/
│   ├── index.html              ← Homepage
│   ├── pages/
│   │   ├── about.html          ← About page
│   │   ├── projects.html       ← Projects page
│   │   ├── contact.html        ← Contact page
│   │   └── project-detail.html ← Single project page
│   │
│   ├── css/
│   │   └── style.css           ← All your styles
│   │
│   ├── js/
│   │   ├── main.js             ← Main scripts
│   │   ├── projects.js         ← Projects page logic
│   │   └── contact.js          ← Contact form logic
│   │
│   ├── images/
│   │   ├── profile.jpg         ← Your photo (replace to update)
│   │   └── projects/           ← Project screenshots
│   │       ├── project1.jpg
│   │       └── project2.jpg
│   │
│   ├── data/
│   │   ├── content.json        ← Your personal info (edit to update)
│   │   ├── projects.json       ← Your projects (edit to update)
│   │   └── skills.json         ← Your skills (edit to update)
│   │
│   └── files/
│       └── your-resume.pdf     ← Replace to update resume
│
├── backend/
│   ├── server.js               ← Express server
│   ├── .env                    ← Secret keys (NEVER share this)
│   ├── .gitignore              ← Files Git should ignore
│   └── package.json            ← Node dependencies
│
└── README.md                   ← Project notes
```

---

## 🗓️ Suggested Timeline

| Week | Goal |
|------|------|
| Week 1 | Setup, Tools, Project structure, Git |
| Week 2 | Homepage (HTML + CSS + Content) |
| Week 3 | About Page + Projects Page |
| Week 4 | Skills + Contact Page |
| Week 5 | Backend (Contact Form working) |
| Week 6 | Testing, fixing bugs, mobile responsiveness |
| Week 7 | Deploy frontend + backend |
| Week 8 | Polish, custom domain, final review |

---

## ✅ Progress Checklist

### Setup
- [ ] VS Code installed with extensions
- [ ] Node.js installed
- [ ] GitHub account created
- [ ] Project folder structure created
- [ ] Git initialized

### Homepage
- [ ] HTML structure complete
- [ ] `content.json` filled with real info
- [ ] Profile photo added
- [ ] CSS colors customized
- [ ] Navbar working
- [ ] Hero section complete
- [ ] Mobile responsive

### Other Pages
- [ ] About page complete
- [ ] Projects page with JSON data
- [ ] Skills page complete
- [ ] Contact page with form

### Backend
- [ ] Node.js server running locally
- [ ] Contact form sends real emails
- [ ] Environment variables set up

### Deployment
- [ ] Frontend live on Netlify
- [ ] Backend live on Render
- [ ] Custom domain (optional)
- [ ] All links working

---

*Last updated: February 2026*
*You own this plan. Modify it. Make it yours.*
