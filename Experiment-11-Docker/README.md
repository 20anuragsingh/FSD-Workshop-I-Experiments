# Experiment 11: Dockerizing a Node.js and MongoDB Application (Value Added)

## Aim
Write a `Dockerfile` for a Node.js and MongoDB application, build a Docker image, and run the container locally using environment variables.

## Steps to Run
```bash
# 1. Generate package-lock.json (first time only)
npm install

# 2. Build the Docker image
docker build -t fsd-student-api .

# 3a. Run with MongoDB Atlas
docker run --name student-api -p 3000:3000 \
  -e PORT=3000 \
  -e MONGODB_URI="YOUR_MONGODB_ATLAS_URI" \
  fsd-student-api

# 3b. Or run with local MongoDB on Linux
docker run --name student-api --network host \
  -e PORT=3000 \
  -e MONGODB_URI="mongodb://127.0.0.1:27017/studentDB" \
  fsd-student-api

# 4. Verify
docker ps
docker logs student-api

# 5. Stop and remove after testing
docker stop student-api
docker rm student-api
```

## Result
The `fsd-student-api` image builds cleanly, the container runs on port `3000`, connects to MongoDB, and returns `Student API is running` at `http://localhost:3000/`. Save the screenshot as `output/Experiment-11.png`.
