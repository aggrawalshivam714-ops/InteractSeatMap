# Lumina Grand Theatre – Interactive Ticket Booking System

An interactive theatre ticket booking application built with React, TypeScript, and modern frontend technologies. The platform provides a visual auditorium seating experience where users can explore theatre productions, select seats, view ticket prices, and complete a simulated booking process.

## Overview

Lumina Grand Theatre aims to improve the traditional ticket booking experience through an interactive and responsive interface.

The application features a dynamically generated SVG seating layout, allowing users to select seats, explore different seating categories, and view pricing information in real time. It also includes a simulated seat reservation timer and a multi-step booking workflow.

## Key Features

- **Interactive Seating Map:** Dynamically generated SVG-based theatre seating layout.
- **Seat Selection:** Select and deselect seats with real-time status updates.
- **Seating Categories:** Multiple seating tiers, including VIP, Premium, Standard, and Balcony.
- **Dynamic Pricing:** Ticket prices are calculated according to the selected seating category.
- **Seat Reservation Timer:** Simulated 10-minute reservation countdown.
- **Zoom and Navigation:** Zoom in, zoom out, and reset controls for the seating map.
- **Booking Management:** Manage selected shows, showtimes, seats, and customer information.
- **Checkout Process:** View booking details and an itemized price breakdown.
- **Booking Confirmation:** Generate a digital ticket confirmation with a reference code.
- **Responsive Interface:** Modern UI designed for an accessible and consistent user experience.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based frontend development |
| TypeScript | Static typing and maintainable code |
| Vite | Development server and build tooling |
| Tailwind CSS | Responsive UI styling |
| Zustand | Application state management |
| Framer Motion | UI animations and transitions |
| React Router | Client-side navigation |
| Lucide React | Icon library |
| SVG | Interactive theatre seating visualization |

## Project Architecture

The project follows a modular component-based architecture.

```text
src/
├── assets/              # Static assets
├── components/
│   ├── common/          # Reusable UI components
│   ├── layout/          # Navbar, footer and layouts
│   ├── seating/         # Interactive seating components
│   └── booking/         # Booking and checkout components
├── data/                # Theatre and pricing data
├── hooks/               # Custom React hooks
├── pages/               # Application pages
├── routes/              # Routing configuration
├── stores/              # Zustand state management
├── types/               # TypeScript interfaces
├── utilities/           # Helper functions
├── App.tsx
├── index.css
└── main.tsx
```

## Application Workflow

1. **Browse Productions:** Explore available theatre productions and show information.
2. **Select a Showtime:** Choose the preferred date and performance time.
3. **Choose Seats:** Interact with the auditorium map and select available seats.
4. **Review Booking:** Check selected seats, ticket prices, and booking details.
5. **Complete Checkout:** Enter customer information and confirm the simulated booking.
6. **View Confirmation:** Access the generated digital ticket and booking reference.

## Installation and Setup

### Prerequisites

- Node.js 18 or later
- npm 9 or later
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Navigate to the Project Directory

```bash
cd interactive-seat
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### 5. Create a Production Build

```bash
npm run build
```

### 6. Run Code Quality Checks

```bash
npm run lint
```

## State Management

The application uses Zustand to manage booking and interface state.

**Booking Store (`useBookingStore`)**
- Selected theatre production
- Showtime selection
- Selected seats
- Booking price calculations
- Customer information
- Booking confirmation data

**UI Store (`useUIStore`)**
- Seating map zoom level
- Active seating category filter
- Selected and hovered seat states
- Modal visibility

## Current Implementation

The current implementation focuses on frontend functionality and simulated booking operations.

- Theatre seating is generated using SVG and mathematical positioning.
- Seat selection and pricing updates are handled through client-side state.
- The reservation countdown simulates temporary seat holding.
- Booking confirmation is generated within the application.

**Note:** This project currently uses simulated booking functionality. It does not represent a production payment gateway or server-side reservation system.

## Future Enhancements

- Backend integration for persistent bookings.
- User authentication and booking history.
- Real-time seat availability synchronization.
- Payment gateway integration.
- Advanced seat recommendation system.
- 3D seating and stage-view simulation.
- Group booking and discount management.

## Project Objectives

- Develop an interactive ticket booking interface.
- Implement dynamic SVG-based seating visualization.
- Apply state management in a multi-page React application.
- Improve frontend architecture through reusable components.
- Understand real-world booking workflows and UI interactions.

## License

This project is developed for educational and portfolio purposes. A license can be added when the repository's distribution terms are finalized.
