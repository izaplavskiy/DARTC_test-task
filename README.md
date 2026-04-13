# DARTC_test-task

# TechStore — Test Task Frontend UI

Responsive landing page implementation based on the provided mobile design.

The project demonstrates semantic HTML structure, component-based layout architecture, accessibility-ready navigation, and responsive UI behavior across breakpoints.

---

## Live Demo

Live version: https://dartc-test-task.vercel.app
Repository: https://github.com/izaplavskiy/DARTC_test-task

---

## Technologies Used

The project was implemented using:

- HTML5 (semantic layout)
- SCSS (modular styling architecture)
- JavaScript (vanilla, no frameworks)
- Vite (build tool)
- BEM methodology (CSS structure)
- Responsive layout (mobile-first approach)

---

## Project Features

Implemented UI components:

- Responsive header with mobile drawer navigation
- Accessible submenu accordion behavior
- Promo slider (horizontal scroll)
- Breadcrumb navigation
- Social proof block
- Product cards (reusable component)
- Featured product section
- Contact form with validation-ready structure
- Responsive layout adaptation for desktop screens

Accessibility features:

- aria-expanded navigation states
- aria-controls submenu relationships
- semantic sectioning
- visually-hidden helper usage
- proper interactive element hierarchy

Performance improvements:

- lazy-loaded images
- async image decoding
- optimized layout rendering with aspect-ratio containers

---

## Project Structure

```
01DARTC-test
└── DARTC-test-task
    ├── README.md
    ├── dist
    │   ├── assets
    │   │
    │   └── index.html
    ├── index.html
    ├── package-lock.json
    ├── package.json
    ├── public
    │   └── assets
    │       └── images
    │
    ├── scss
    │   ├── base
    │   │   ├── _reset.scss
    │   │   ├── _typography.scss
    │   │   └── _variables.scss
    │   ├── components
    │   │   ├── _breadcrumbs.scss
    │   │   ├── _buttons.scss
    │   │   ├── _forms.scss
    │   │   └── _product-card.scss
    │   ├── layout
    │   │   ├── _footer.scss
    │   │   ├── _header.scss
    │   │   └── _main.scss
    │   └── utilities
    │       ├── _helpers.scss
    │       └── _mixins.scss
    └── src
        ├── main.js
        ├── style.css
        └── style.scss
```

---

## Build Tool

This project uses:

Vite

Why Vite:

- fast development server
- optimized production build
- simple configuration
- modern frontend workflow

---

## Installation and Local Development

Clone repository:

```
git clone https://github.com/izaplavskiy/DARTC_test-task.git
```

Go to project folder:

```
cd DARTC_test-task
```

Install dependencies:

```
npm install
```

Run development server:

```
npm run dev
```

Build production version:

```
npm run build
```

Preview production build:

```
npm run preview
```

---

## Responsive Strategy

Mobile-first layout approach:

```
mobile → tablet → desktop
```

Breakpoints:

```
mobile: default
tablet: 768px
desktop: 1200px
```

Layout behavior:

- container-based structure
- flexible grid alignment
- reusable product-card component
- adaptive navigation transformation

---

## Navigation Architecture

Single semantic navigation tree shared across:

- mobile drawer menu
- desktop dropdown navigation

Accordion submenu logic implemented with:

```
aria-expanded
aria-controls
hidden attribute
```

---

## Form Implementation

Form includes:

- accessible label wrapping inputs
- required field indication
- semantic input types
- helper text states (error / success ready)
- scalable validation structure

---

## Deployment

Project deployed using:

Vercel

Automatic deployment is triggered on push to main branch.

---

## Author

Frontend UI implementation by:

Igor Zaplavskiy
