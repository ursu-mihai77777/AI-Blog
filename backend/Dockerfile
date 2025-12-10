# backend/Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package.json and install deps
COPY package*.json ./
RUN npm install

# Copy all backend files
COPY . .

# Install netcat to wait for Postgres
RUN apk add --no-cache netcat-openbsd

# Expose backend port
EXPOSE 5000

# CMD: wait for Postgres then start backend
CMD ["sh", "-c", "echo Waiting for Postgres...; while ! nc -z $POSTGRES_HOST 5432; do sleep 2; done; echo Postgres is up!; node src/index.js"]
