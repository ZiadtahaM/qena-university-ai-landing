# Qena University AI Landing Page

**Live demo:** https://ziadtaham.github.io/qena-university-ai-landing/

Welcome to the **Qena University AI Landing Page** repository! This project is a modern, beautifully designed single-page application built with **Angular 16**. It serves as a showcase for the university's artificial intelligence research initiatives.

## 🌟 Features

- **Premium Modern Aesthetic:** Utilizes a custom dark theme with dynamic radial gradients and glassmorphism.
- **Responsive Design:** Fully responsive layout that looks stunning on desktops, tablets, and mobile devices.
- **Dynamic Content Rendering:** Uses Angular's `*ngFor` directive to dynamically render research areas from a structured data model.
- **Smooth Scrolling & Micro-animations:** Implements smooth scroll behaviors and subtle hover animations for interactive elements.
- **Strict Typing:** Fully typed TypeScript components for type safety.

## 🛠️ Technology Stack

- **Framework:** Angular 16 (TypeScript, HTML, CSS)
- **Styling:** Vanilla CSS (No external libraries required to maintain optimal performance)
- **Fonts:** Google Fonts (`Outfit` for display, `Inter` for body)
- **Build Tool:** Angular CLI

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) (Node Package Manager)
- [Angular CLI](https://angular.io/cli) globally installed (`npm install -g @angular/cli`)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-github-repo-url>
   cd generated-angular-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm start
   ```
   Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## 🏗️ Architecture & Structure

The application is structured around a central `AppComponent` (`src/app/app.component.ts`), which acts as the controller for the landing page.

### Key Components

- **Header (`<header>`):** Contains the navigation. It utilizes an `@HostListener` in Angular to detect scroll events and apply a glassmorphic background dynamically.
- **Hero Section (`#hero`):** A visually striking introductory section with glowing orb animations (handled purely via CSS).
- **Features Section (`#features`):** Iterates over the `aiFeatures` array to display cards for Machine Learning, NLP, Computer Vision, and Robotics. Each card receives a dynamic CSS class for unique color accents.
- **Contact Section (`#contact`):** A call-to-action section housed inside a sleek glass panel.

## 🎨 Design System

The styling is defined globally in `src/styles.css` and component-specifically in `src/app/app.component.css`.

**CSS Variables Used:**
- `--bg-color`: Deep dark blue/black backdrop.
- `--surface-color` / `--surface-border`: Used for glassmorphism panels.
- `--primary-glow` / `--secondary-glow`: Cyan and Purple accents for text gradients and background spheres.
- `--font-display` / `--font-body`: Custom typography stack.

## 🚀 Deployment

### Deploying to GitHub Pages / Cloudflare Pages

This project is configured to be easily deployed to static hosting services like **Cloudflare Pages**.

1. Build the production application:
   ```bash
   npm run build
   ```
   *This creates a `dist/qena-university-ai-landing/` directory.*

2. Deploy using Cloudflare Wrangler CLI:
   ```bash
   npx wrangler pages deploy dist/qena-university-ai-landing
   ```

## 📝 License
This project is for educational and portfolio purposes.
