#  AI Tech Blog

A fully automated system that generates, formats, and publishes technical tutorials using Artificial Intelligence.

##  How to Run the Project

This project is fully containerized. You only need **Docker** installed.

1.  **Clone the repository:**
    ```bash
    git clone <your-github-link>
    cd <project-folder-name>
    ```

2.  **Environment Setup:**
    Rename the `.env.example` file to `.env` inside the `infra` folder (or where your docker-compose file is located) and add your Hugging Face API key.

3.  **Start the Application:**
    Run this command in the terminal:
    ```bash
    docker-compose up --build
    ```

4.  **Access the Application:**
    * Frontend: http://localhost:5173
    * Backend API: http://localhost:5000

##  Technical Documentation
For details regarding the Microservices architecture, database, and data flow, please read the [ARCHITECTURE.md](./ARCHITECTURE.md) file.