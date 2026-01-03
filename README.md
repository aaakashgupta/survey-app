# Survey App

> A full-stack survey application for college feedback and analytics.

## Overview

Survey App is a responsive full-stack web application that lets users register, submit feedback for colleges, and view analytics for submitted surveys. It includes a Node.js/Express backend with MongoDB models, and a React frontend for UI and visualizations.

## Key Features

- User authentication (register/login)
- Create and submit college surveys
- View aggregated analytics and top colleges
- Map view of city-wise results
- Seeder utility to populate sample data

## Tech Stack

- Backend: Node.js, Express
- Database: MongoDB (Mongoose models)
- Frontend: React (Create React App)
- Styling: CSS modules / custom styles

## Quick Start

Prerequisites: Node.js (LTS), npm, MongoDB (or a hosted MongoDB URI)

Backend (from `backend`):

```bash
cd backend
npm install
# create a .env with MONGODB_URI and JWT_SECRET as needed
node seeder.js   # optional: seed sample data
node server.js   # or use nodemon if available
```

Frontend (from `frontend`):

```bash
cd frontend
npm install
npm start
```

The frontend runs on `http://localhost:3000` by default and the backend on the configured port.

## Project Structure

Top-level folders:
- `survey-app/`
  - `backend/`
    - `package.json`
    - `seeder.js`
    - `server.js`
    - `middleware/`
      - `auth.js`
    - `models/`
      - `College.js`
      - `Survey.js`
      - `User.js`
    - `routes/`
      - `analyticsRoutes.js`
      - `authRoutes.js`
      - `collegeRoutes.js`
      - `surveyRoutes.js`

  - `frontend/`
    - `package.json`
    - `README.md`
    - `public/`
      - `index.html`, `manifest.json`, `robots.txt`
    - `src/`
      - `App.js`, `index.js`, styles and tests
      - `components/`
        - `FeedbackTypeDropdown.js`, `Navbar.js`, `SurveyForm.js`, `SurveyList.js`
      - `pages/`
        - `CityMap.js`, `CollegeAnalytics.js`, `Dashboard.js`, `Home.js`, `Login.js`, `Register.js`, `TopColleges.js`
      - `styles/` (CSS files for pages and components)

## Contributing

Contributions are welcome. Please open issues or PRs for bugs, features, or documentation improvements.

## Maintainer

- Akash Gupta [mail : aaakashgupta2023@gmail.com]

If you want contact details added or additional maintainers, update this section.