# 🏗️ AI Tech Blog – System Architecture

## 1. Project Overview
The **AI Tech Blog** is a fully autonomous content platform designed to generate, store, and display technical articles without human intervention.  
It uses a **microservices-based architecture** combined with a background scheduler that communicates with an external AI API to ensure a continuous stream of fresh content.

---

## 2. High-Level Architecture Diagram

```mermaid
graph TD
    User["End User"] -->|HTTP Request| Frontend["Frontend (React)"]
    Frontend -->|REST API| Backend["Backend (Node.js / Express)"]

    subgraph "Internal Infrastructure (Docker Network)"
        Backend -->|SQL Query| DB[("PostgreSQL Database")]
        Cron["Scheduler Service (Cron)"] -->|Trigger Job| Backend
    end

    Backend -->|Prompt Generation| AI["External AI API (Hugging Face)"]
    AI -->|Generated Content| Backend
```

---

## 3. Technology Stack

### Frontend
- **Framework:** React.js (Vite)
- **Port:** 5173
- **Container:** Dockerized Node environment

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Port:** 5000
- **External Integration:** Hugging Face API

### Database
- **System:** PostgreSQL 15 (Alpine)
- **Table Name:** `articles`
- **Persistence:** Docker Volume (`pgdata`)

### Infrastructure
- **Containerization:** Docker & Docker Compose
- **Network:** Bridge Network (isolated internal communication)

---

## 4. Core Components & Data Flow

### A. Content Generation Cycle (The “Writer”)
1. **Trigger:** The scheduler service (Cron) initiates a background task.
2. **Request:** The Backend sends a prompt to the Hugging Face AI API.
3. **Processing:** The Backend validates and formats the generated content.
4. **Storage:** The finalized article is inserted into the `articles` table in PostgreSQL.

### B. Content Delivery Cycle (The “Reader”)
1. **Access:** A user visits the React application at `http://localhost:5173`.
2. **Fetch:** The Frontend sends a `GET` request to the Backend API at `http://localhost:5000`.
3. **Query:** The Backend retrieves the latest articles from PostgreSQL.
4. **Response:** The Backend returns JSON data to the Frontend.
5. **Render:** Articles are dynamically rendered in the UI.

---

## 5. Database Schema

### Table: `articles`

| Column Name   | Data Type          | Description                        |
|--------------|--------------------|------------------------------------|
| `id`         | SERIAL PRIMARY KEY | Unique identifier for each article |
| `title`      | VARCHAR(255)       | Article headline                   |
| `content`    | TEXT               | Full body of the article           |
| `date`       | TIMESTAMP          | Creation time                      |

---

## 6. Deployment & Security

- **Cloud-Agnostic Deployment:** Managed via Docker Compose.
- **Environment Variables:** Sensitive credentials (e.g. `HF_TOKEN`) are injected using a `.env` file and are never hardcoded.
- **Service Isolation:**  
  - The PostgreSQL database is not publicly exposed.
  - It is accessible only by the Backend service within the Docker network.
- **Network Security:** Internal services communicate exclusively over a private Docker bridge network.
