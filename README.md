# Campus Ride

**Making campus transportation easier, one ride at a time.**

Campus Ride is a campus-focused ride-booking platform designed to make transportation around university environments easier, more convenient, and accessible.

This repository contains the **Campus Ride landing page**, which introduces the platform, highlights its features, explains how it works, and directs visitors to the Campus Ride web application.

## Overview

Getting around campus should not be stressful. Campus Ride aims to provide a simpler way for students and other campus users to connect with drivers and move between campus destinations.

The landing page serves as the public-facing introduction to the platform.

## Features

- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Hero Section:** Introduces Campus Ride and provides clear calls to action.
- **Features Section:** Highlights the platform's key offerings.
- **Why Campus Ride:** Communicates the value of campus-focused transportation.
- **How It Works:** Explains the intended ride-booking process.
- **Web App Access:** Directs visitors to the Campus Ride web application.
- **Animated Interactions:** Smooth entrance and interaction animations.
- **Modern Footer:** Provides navigation and relevant platform links.

## Tech Stack

The project is built with:

- **React.js** – Component-based user interface.
- **Tailwind CSS** – Responsive styling and utility-first design.
- **Framer Motion** – Animations and interactive transitions.
- **JavaScript (JSX)** – Application development.

## Brand Identity

Campus Ride uses a visual identity built around a deep-purple and white color palette.

| Color | Hex Code | Usage |
|---|---|---|
| Primary Purple | `#4A0E4E` | Primary branding and buttons |
| Supporting Purple | `#7A3A7D` | Secondary accents |
| White | `#FFFFFF` | Backgrounds and contrast |

## Project Structure

The project follows a component-based React structure.

```text
campus-ride/
├── public/
│   ├── logo1.png
│   └── campus-ride-hero.png
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Features.jsx
│   │   ├── WhyChoose.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── Download.jsx
│   │   └── Footer.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

*Note: Adjust the structure above if your actual project folders or filenames differ.*

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/campus-ride.git
```

### 2. Enter the project directory

```bash
cd campus-ride
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the landing page.

## Required Dependencies

If they are not already installed, install the main project dependencies:

```bash
npm install framer-motion
```

If your project uses React Toastify elsewhere, install it separately:

```bash
npm install react-toastify
```

## Configuration

Before deploying, make sure to:

1. Replace the placeholder web application URL in the `Download.jsx` component with the actual Campus Ride web app URL.
2. Replace placeholder social media links with official Campus Ride profiles.
3. Confirm that all images and branding assets are available in the `public` directory.
4. Verify that all navigation links point to the correct sections.

## Development Status

**Current Stage: Landing Page Completed**

The public-facing landing page has been developed.

The next development phase is the **Campus Ride Web Application**, where the core platform experience will be implemented.

Planned areas of development include:

- User registration and authentication.
- Rider and driver experiences.
- Ride requests and booking management.
- Driver availability and ride handling.
- Ride status and trip management.
- Payment integration.

These are planned capabilities, not claims that they are already implemented in this repository.

## Future Development

Campus Ride will continue evolving from its public landing page into a functional campus mobility platform.

The focus will be on building a reliable, intuitive, and responsive web application that simplifies transportation within campus communities.

---

**Campus Ride**  
*Your Campus. Your Ride.*