# Experiment 10: Version Control and GitHub Submission

## Aim
Organize and push the MongoDB and Express REST API project to GitHub with a proper `README.md`, `.gitignore`, `.env.example`, and clean folder structure without exposing secrets.

## Folder Structure
```text
Experiment-10-Git-GitHub/
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Steps to Run
```bash
npm install
cp .env.example .env
npm start
```

## API Endpoints

| Method | Endpoint | Description | Status Code |
| ------ | -------- | ----------- | ----------- |
| GET | `/` | Health check message | `200 OK` |
| POST | `/students` | Create a new student | `201 Created` |
| GET | `/students` | Get all students | `200 OK` |
| PUT | `/students/:id` | Update a student by ID | `200 OK` |
| DELETE | `/students/:id` | Delete a student by ID | `200 OK` |

## GitHub Submission Commands
```bash
git init
git add .
git commit -m "Experiment 10: Git and GitHub submission"
git branch -M main
git remote add origin https://github.com/USERNAME/FSD-Workshop-I-Experiments.git
git push -u origin main
```

## Result
The structured project is committed and pushed to GitHub with `README.md`, `.gitignore`, and `.env.example`, while `node_modules/` and `.env` remain excluded. Save the screenshot as `output/Experiment-10.png`.
