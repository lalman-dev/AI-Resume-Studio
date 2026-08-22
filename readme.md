<div align="center">

# 📄 AI Resume Studio

**A full-stack resume builder with AI-powered enhancement.**

Create, edit, and refine resumes with OpenAI-assisted writing for summaries and job descriptions — built end to end on a React/Node stack, including the auth, state management, and file upload layers.

[![Live Demo](https://img.shields.io/badge/demo-ai--resume--studio-6366F1?style=for-the-badge&logo=vercel&logoColor=white)](https://ai-resume-studio-snowy.vercel.app)
[![GitHub](https://img.shields.io/badge/source-lalman--dev%2FAI--Resume--Studio-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/lalman-dev/AI-Resume-Studio)

![React](https://img.shields.io/badge/React%2019-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI%20API-412991?style=flat-square&logo=openai&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## 📊 PageSpeed Insights

| Metric | Score |
| --- | :---: |
| ⚡ Performance | **100** |
| ♿ Accessibility | **95** |
| ✅ Best Practices | **100** |
| 🔍 SEO | **100** |
| 🤖 Agentic Browsing | **2/2** |

> Scores from [PageSpeed Insights](https://pagespeed.web.dev/) — a perfect Performance, Best Practices, and SEO score, with near-perfect Accessibility.

---

## ✨ Features

- 📝 **Resume CRUD** — Create, edit, and delete resumes with persistent MongoDB storage
- 🔐 **JWT Authentication** — Protected routes with a global Axios interceptor attaching tokens automatically
- 🤖 **AI-Assisted Writing** — OpenAI-powered enhancement for resume summaries and job descriptions
- 🖼️ **Profile Image Upload** — Multer + ImageKit pipeline (frontend preview complete; see [Known Limitations](#-known-limitations))
- 🔄 **Global State** — Redux Toolkit manages auth and resume state across the app
- 📱 **Responsive UI** — Tailwind CSS v4 layout that holds up across breakpoints

---

## 🛠️ Tech Stack

| Layer | Technology |
| --- | --- |
| 🧩 Frontend | React 19, TypeScript |
| 🎨 Styling | Tailwind CSS v4, Framer Motion |
| 🗂️ State | Redux Toolkit |
| 🧭 Routing | React Router v7 |
| 🌐 HTTP | Axios |
| ⚙️ Backend | Node.js, Express |
| 🗄️ Database | MongoDB + Mongoose |
| 🔑 Auth | JWT, Bcrypt |
| 📤 Uploads | Multer, ImageKit |
| 🤖 AI | OpenAI API |

---

## 🐛 What Actually Broke — and What I Learned

This was my first serious backend project. I came in strong on frontend and learned the backend almost entirely through debugging real failures rather than tutorials — these are the four that taught me the most.

**JWT authorization failing after login**
Users logged in fine, but every protected route returned 401. The root cause wasn't the auth logic — it was inconsistency: some calls attached the token manually, others relied on defaults, and they conflicted. Fixed with a global Axios interceptor that attaches the JWT to every request, removing all manual header overrides. This is the bug that changed how I debug — I stopped hunting for a broken line and started tracing the full request lifecycle: what the frontend sends, what middleware sees, what the handler receives.

**Resume rename reverting on refresh**
The UI updated instantly, so it looked fixed — until a refresh reverted it. Two compounding bugs: a route mismatch (`/resume` vs `/resumes`) and an update payload that didn't match what the backend expected, so MongoDB silently no-op'd. Fixed by aligning both. Lesson: a UI that lies to you is worse than an error — silent failures are the hardest to catch.

**AI job-description enhancement always failing**
Summary enhancement worked; job-description enhancement, the same feature on a different endpoint, always failed. The frontend was calling a route that didn't exist, and even after fixing that, the response key names didn't match. Endpoint path, response shape, and headers all had to line up — small frontend/backend naming mismatches can silently break an entire feature.

**Multer vs JSON payload conflicts**
Some update requests randomly 400'd. Multer expected `multipart/form-data`, but plain text updates were sending JSON — so the body was empty by the time it reached the route. Fixed by fully separating file-upload logic from text-update logic: multipart only fires when a file is actually present.

---

## ⚠️ Known Limitations

**Image upload** is partially implemented — frontend preview works, Multer detects the file, and the ImageKit integration is in place, but coordinating multipart file uploads with complex resume state updates without introducing regressions didn't fully stabilize. I'm documenting this rather than hiding it: forcing it through risked breaking the rest of the app, and knowing when to stop and stabilize was part of the call. Revisiting with a cleaner separation of concerns is next.

---

## ✅ What Works Reliably

- Authentication and protected routes
- Resume creation, editing, deletion
- AI summary and job-description enhancement
- Frontend routing and Redux state management
- MongoDB persistence for all resume data

---

## 🚀 Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/lalman-dev/AI-Resume-Studio.git
```

**2. Install and run the frontend**

```bash
cd client
npm install
npm run dev   # http://localhost:5173
```

**3. Install and run the backend** (new terminal)

```bash
cd server
npm install
npm run server   # http://localhost:3000
```

**4. Set up environment variables**

Create `server/.env`:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_api_key
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

Open [http://localhost:5173](http://localhost:5173) 🎉

---

## 🗺️ What I'd Improve Next

- [ ] Rebuild image upload with cleaner separation from resume update logic
- [ ] Add Jest and React Testing Library coverage
- [ ] Move from polling to a proper loading/optimistic-update pattern for AI enhancement

---

## 👤 Author

**Lalman** — Full-Stack Engineer, Frontend-Focused
[🌐 lalman.dev](https://lalman.dev) · [💻 github.com/lalman-dev](https://github.com/lalman-dev) · [🔗 linkedin.com/in/lalman-dev](https://linkedin.com/in/lalman-dev)
