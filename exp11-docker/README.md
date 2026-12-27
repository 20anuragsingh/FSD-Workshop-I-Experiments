# Experiment 11: Dockerizing a Node.js and MongoDB Application

## Step 1: Generate `package-lock.json` (first time only)
```bash
npm install
```
> The `Dockerfile` uses `npm ci --omit=dev`, which requires `package-lock.json`.

## Step 2: Build the Docker Image
```bash
docker build -t fsd-student-api .
```

## Step 3: Run the Container

With MongoDB Atlas (recommended):
```bash
docker run --name student-api -p 3000:3000 \
  -e PORT=3000 \
  -e MONGODB_URI="YOUR_MONGODB_ATLAS_URI" \
  fsd-student-api
```

With local MongoDB on Linux:
```bash
docker run --name student-api --network host \
  -e PORT=3000 \
  -e MONGODB_URI="mongodb://127.0.0.1:27017/studentDB" \
  fsd-student-api
```

## Step 4: Verify
```bash
docker ps
docker logs student-api
```
Open `http://localhost:3000/` (shows `Student API is running`) or test `/students` in Postman.

## Step 5: Stop and Remove
```bash
docker stop student-api
docker rm student-api
```
