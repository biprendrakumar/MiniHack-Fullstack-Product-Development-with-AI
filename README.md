# LearnHub — MiniHack: Fullstack Product Development with AI

LearnHub is a modern e-learning platform UI built as part of a MiniHack on fullstack product development with AI. It's a React 19 + Vite single-page application that lets users browse courses, track enrollment/progress, and interact with reviews and notifications, backed by a lightweight mock REST API powered by `json-server`.

## ✨ Features

- 📚 **Course catalog** — browse courses with title, instructor, duration, lessons, price, rating, category, and difficulty
- 📈 **Progress tracking** — view enrollment counts and per-course progress
- 👤 **User profiles** — basic user/role data (e.g. student)
- ⭐ **Reviews & notifications** — data models ready for reviews and notification features
- 🎨 **Smooth UI/UX** — animated interactions via Framer Motion and icon support via React Icons
- 🧭 **Client-side routing** — multi-page navigation with React Router
- 📝 **Form handling** — validated forms using React Hook Form
- 🔌 **API layer** — HTTP requests handled with Axios against a mock backend

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 5 |
| Routing | React Router DOM 7 |
| Forms | React Hook Form |
| HTTP Client | Axios |
| Animation | Framer Motion |
| Icons | React Icons |
| Mock Backend | json-server (`db.json`) |

## 📂 Project Structure

```
├── src/                # Application source (components, pages, routes, etc.)
├── dist/               # Production build output
├── db.json             # Mock database (courses, users, reviews, notifications)
├── index.html          # App entry HTML
├── vite.config.js      # Vite configuration
├── package.json        # Scripts & dependencies
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)

### Installation

```bash
git clone https://github.com/biprendrakumar/MiniHack-Fullstack-Product-Development-with-AI.git
cd MiniHack-Fullstack-Product-Development-with-AI
npm install
```

### Running the App

This project needs **two processes running at once**: the mock API server and the Vite dev server.

**1. Start the mock backend** (serves `db.json` on port 5000):
```bash
npm run server
```

**2. In a separate terminal, start the frontend dev server:**
```bash
npm run dev
```

The app will be available at the local URL Vite prints in the terminal (typically `http://localhost:5173`), with the API available at `http://localhost:5000`.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the app for production |
| `npm run preview` | Preview the production build locally |
| `npm run server` | Start the `json-server` mock API on port 5000 |

## 🗃 Mock API

The mock backend (`db.json`) exposes the following resources via `json-server`:

- `GET /courses` — list of course objects (title, instructor, duration, lessons, price, rating, category, difficulty, description, enrolled, progress, image)
- `GET /users` — user objects (name, email, role)
- `GET /reviews` — course reviews
- `GET /notifications` — user notifications

Standard `json-server` REST conventions apply (`GET`, `POST`, `PUT`, `PATCH`, `DELETE` on each resource, plus filtering/sorting via query params).

# EventHive — Event Booking Platform (MERN Stack)

EventHive is a full-stack MERN-based event booking platform built for an event management startup. It gives visitors a digital storefront to browse curated event packages (weddings, corporate events, birthday parties, social gatherings), view details and pricing, and submit booking enquiries — while giving the business owner a centralized admin panel to manage leads and packages.

## 📄 Project Synopsis

**Topic:** EventHive — Event Booking Platform (MERN Stack)
**Institution:** GLA University, Mathura — Department of Computer Engineering Applications
**Mentor:** Mr. Akash Kumar Chaudhary (Technical Trainer)

### About the Project
EventHive replaces manual, phone-based, or in-person client interactions with a structured, always-available online presence — allowing the startup to capture leads efficiently, respond faster, and manage bookings from one place.

### Objective
- Design a visually appealing website that showcases the startup's event packages
- Allow visitors to browse packages, view details, and submit booking/enquiry requests
- Give the business owner (admin) a dashboard to view, manage, and respond to leads and bookings

### Scope
- Public-facing website with package images, descriptions, and pricing
- Lead/booking capture form (event requirements, preferred dates, contact details)
- Admin panel for managing packages, leads, and booking status
- Scalable architecture, extendable to payments, calendar availability, and reviews

### Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, HTML5, CSS3, Bootstrap/Tailwind CSS |
| Backend | Node.js, Express.js (REST APIs) |
| Database | MongoDB |

### Modules
- **Home/Landing Module** — Overview of the startup and navigation
- **Package Showcase Module** — Lists event packages with images, descriptions, pricing
- **Booking/Lead Capture Module** — Client enquiry form (requirements, date, contact, package)
- **Admin Module** — Login, view/manage leads and bookings, add/edit/delete packages
- **Notification Module** *(optional extension)* — Email/SMS confirmation on booking submission

### System Requirements
- **OS:** Windows 10/11, macOS, or Linux
- **Software:** Node.js, MongoDB, VS Code, Git, modern browser

### Hardware Requirements
- Processor: Intel Core i3 or higher (i5 recommended)
- RAM: 4 GB minimum (8 GB recommended)
- Storage: 5 GB+ free space
- Internet connection required

📎 **Full synopsis document:** [EventHive_Project_Synopsis.pdf](./docs/EventHive_Project_Synopsis.pdf)

## 🚀 Getting Started

```bash
git clone <your-repo-url>
cd EventHive
npm install
npm run dev
```

## 🤝 Contributors

- Biprendra Kumar (2415000461)
- Aditya Yadav (2415000124)
- Jitendra Chauhan (2415000735)
- Manisha Sharma (2415000938)
- Amritanjai Singh (2415000197)

## 📄 License

No license has been specified for this project yet.
