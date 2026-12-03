# Smart Campus Connect

## Full-Stack University Management Web Application

### Demo Credentials
- Student: student@campus.com / 123456
- Faculty: faculty@campus.com / 123456
- Admin: admin@campus.com / 123456

### Running the Project

1. Install frontend deps: `cd frontend && npm install`
2. Start frontend: `npm run dev` (localhost:5173)
3. Start backend: `cd backend && node server.js` (localhost:3000)

### Features
- Role-based dashboards (Student/Faculty/Admin)
- Authentication with LocalStorage persistence
- Students can view full announcement, event, and study-material details
- Faculty can share announcements, events, and study materials
- Admins can edit announcements, events, study notes, and requests
- Current campus announcements, upcoming event details, and study notes
- Announcements, Study Materials, Events, Complaints
- AI Campus Assistant chatbot
- Responsive design (desktop/mobile)

> Demo role permissions are enforced in the frontend. This LocalStorage-based login is for local demonstration only and is not production authentication.

### Tech Stack
React, Vite, Tailwind CSS, Express, LocalStorage