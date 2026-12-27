# Experiment 12: Student Management System (MERN + Docker + Render)

## Folder Structure
```text
exp12-sms-app/
├── backend/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── services/studentService.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## 1. Run Locally

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI if needed
npm run dev
```
Runs at `http://localhost:5000` (health check: `GET http://localhost:5000/health`).

### Frontend (new terminal)
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Opens at `http://localhost:5173`.

## 2. Run with Docker

Generate `package-lock.json` inside both `backend/` and `frontend/` (`npm install`) first.

```bash
# Backend
docker build -t sms-backend ./backend
docker run -p 5000:5000 \
  -e PORT=5000 \
  -e MONGODB_URI="YOUR_MONGODB_ATLAS_URI" \
  -e CLIENT_ORIGIN="http://localhost:8080" \
  sms-backend

# Frontend
docker build -t sms-frontend --build-arg VITE_API_BASE_URL="http://localhost:5000" ./frontend
docker run -p 8080:80 sms-frontend
```

## 3. Deploy on Render

1. Push the project to GitHub (make sure `.env` and `node_modules/` are ignored).
2. **Backend (Web Service)**:
   - Root Directory: `exp12-sms-app/backend`
   - Build Command: `npm install` (or choose Docker runtime to use `Dockerfile`)
   - Start Command: `npm start`
   - Environment Variables:
     - `MONGODB_URI` = your MongoDB Atlas connection string
     - `CLIENT_ORIGIN` = your deployed frontend URL
     - `PORT` = Render provides this automatically
3. **Frontend (Static Site)**:
   - Root Directory: `exp12-sms-app/frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Environment Variable:
     - `VITE_API_BASE_URL` = your deployed backend URL (e.g. `https://your-backend.onrender.com`)
4. Update backend `CLIENT_ORIGIN` to the final frontend URL and redeploy if needed.
