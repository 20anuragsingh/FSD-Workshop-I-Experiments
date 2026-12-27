# Experiment 12: Student Management System Using MERN, Docker and Render (Value Added)

## Aim
Create a Student Management System using React (Vite), Express, and MongoDB, then containerize it with Docker and deploy it on Render.

## Folder Structure
```text
Experiment-12-MERN-Student-System/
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

## Steps to Run

### 1. Locally
**Backend:**
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
Runs at `http://localhost:5000` (health check: `GET /health`).

**Frontend (new terminal):**
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Opens at `http://localhost:5173`.

### 2. With Docker
Run `npm install` inside both `backend/` and `frontend/` first to generate `package-lock.json`.
```bash
docker build -t sms-backend ./backend
docker run -p 5000:5000 \
  -e PORT=5000 \
  -e MONGODB_URI="YOUR_MONGODB_ATLAS_URI" \
  -e CLIENT_ORIGIN="http://localhost:8080" \
  sms-backend

docker build -t sms-frontend --build-arg VITE_API_BASE_URL="http://localhost:5000" ./frontend
docker run -p 8080:80 sms-frontend
```

### 3. Deploy on Render
1. **Backend (Web Service)** — Root Dir: `Experiment-12-MERN-Student-System/backend`, Build: `npm install`, Start: `npm start`, Env: `MONGODB_URI`, `CLIENT_ORIGIN`.
2. **Frontend (Static Site)** — Root Dir: `Experiment-12-MERN-Student-System/frontend`, Build: `npm install && npm run build`, Publish Dir: `dist`, Env: `VITE_API_BASE_URL`.
3. Update backend `CLIENT_ORIGIN` to the deployed frontend URL.

## Result
Users can list, add, and delete students from the React frontend with data persisted in MongoDB. Save the screenshot as `output/Experiment-12.png`.
