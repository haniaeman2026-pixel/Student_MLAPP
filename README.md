

\<!-- ====================================================== -->

\<!--                  ANIMATED HEADER                       -->

\<!-- ====================================================== -->

\<div align="center">

\<img width="100%" src="[https://capsule-render.vercel.app/api?type=waving&height=230&color=0:07111F,25:102A43,55:1D4E89,100:2563EB&text=STUDENT%20ML%20APP&fontSize=48&fontColor=FFFFFF&fontAlignY=38&desc=Machine%20Learning%20%7C%20FastAPI%20%7C%20Docker&descAlignY=58&descSize=17&animation=fadeIn](https://capsule-render.vercel.app/api?type=waving\&height=230\&color=0:07111F,25:102A43,55:1D4E89,100:2563EB\&text=STUDENT%20ML%20APP\&fontSize=48\&fontColor=FFFFFF\&fontAlignY=38\&desc=Machine%20Learning%20%7C%20FastAPI%20%7C%20Docker\&descAlignY=58\&descSize=17\&animation=fadeIn)" />

\<img src="[https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=21&duration=3000&pause=1000&color=38BDF8&center=true&vCenter=true&width=650&lines=Student+Marks+Prediction+Application;Powered+by+Machine+Learning;Built+with+Python+and+FastAPI;Containerized+with+Docker](https://readme-typing-svg.demolab.com?font=Fira+Code\&weight=600\&size=21\&duration=3000\&pause=1000\&color=38BDF8\&center=true\&vCenter=true\&width=650\&lines=Student+Marks+Prediction+Application;Powered+by+Machine+Learning;Built+with+Python+and+FastAPI;Containerized+with+Docker)" alt="Typing SVG" />

\<br/>

\<p>
&#x20; \<img src="[https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge\&logo=python\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge\&logo=fastapi\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/Scikit--Learn-ML-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white](https://img.shields.io/badge/Scikit--Learn-ML-F7931E?style=for-the-badge\&logo=scikitlearn\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/Docker-Containerized-2496ED?style=for-the-badge&logo=docker&logoColor=white](https://img.shields.io/badge/Docker-Containerized-2496ED?style=for-the-badge\&logo=docker\&logoColor=white)" />
\</p>

\<p>
&#x20; \<img src="[https://img.shields.io/badge/Status-Completed-22C55E?style=flat-square](https://img.shields.io/badge/Status-Completed-22C55E?style=flat-square)" />
&#x20; \<img src="[https://img.shields.io/badge/Model-Linear%20Regression-8B5CF6?style=flat-square](https://img.shields.io/badge/Model-Linear%20Regression-8B5CF6?style=flat-square)" />
&#x20; \<img src="[https://img.shields.io/badge/API-REST-0EA5E9?style=flat-square](https://img.shields.io/badge/API-REST-0EA5E9?style=flat-square)" />
\</p>

\</div>

---

## Overview

**Student ML App** is a machine learning-based web application designed to predict student marks based on study hours.

The application uses a **Linear Regression** model built with Scikit-learn and exposes its functionality through a FastAPI backend.

The project also demonstrates Docker-based containerization, allowing the application to be packaged and run consistently across different environments.

## Key Features

- **Machine Learning Prediction:** Uses Linear Regression to estimate student marks.
- **FastAPI Backend:** Provides a lightweight API application.
- **Model Training:** Trains the machine learning model using a Python training script.
- **Model Persistence:** Saves the trained model as a `.pkl` file.
- **Docker Containerization:** Packages the application and its dependencies into a Docker image.
- **Interactive API Documentation:** Provides API documentation through Swagger UI.
- **Portable Deployment:** Supports running the application through Docker.

## Technology Stack

| Technology        | Purpose                   |
| ----------------- | ------------------------- |
| Python 3.12       | Core programming language |
| FastAPI           | Backend API framework     |
| Scikit-learn      | Machine learning          |
| Linear Regression | Prediction algorithm      |
| NumPy             | Numerical operations      |
| Joblib            | Model serialization       |
| Uvicorn           | ASGI application server   |
| Docker            | Containerization          |

## Project Architecture

```text
Student_MLAPP/
│
├── main.py
├── train_model.py
├── requirements.txt
├── Dockerfile
├── .dockerignore
│
└── model/
    └── student_model.pkl
```

**Workflow:**

```text
Study Hours
     |
     v
FastAPI Application
     |
     v
Trained ML Model
     |
     v
Linear Regression
     |
     v
Predicted Marks
```

## Machine Learning Model

This project uses **Linear Regression**, a supervised machine learning algorithm.

The model is trained using study-hours and marks data.

- Input feature: Study Hours
- Target variable: Student Marks
- Algorithm: Linear Regression
- Training script: `train_model.py`
- Saved model: `model/student_model.pkl`

The included training dataset is a small illustrative dataset for demonstrating the machine learning workflow. It is not a validated model for real academic assessment.

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/haniaeman2026-pixel/Student_MLAPP.git
```

```bash
cd Student_MLAPP
```

### 2. Create a Virtual Environment

```bash
python -m venv .venv
```

Activate on Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Train the Machine Learning Model

```bash
python train_model.py
```

### 5. Run the FastAPI Application

```bash
uvicorn main:app --host 0.0.0.0 --port 8080
```

### 6. Open the Application

| Resource         | URL                                                      |
| ---------------- | -------------------------------------------------------- |
| Application      | [http://localhost:8080](http://localhost:8080)           |
| Swagger API Docs | [http://localhost:8080/docs](http://localhost:8080/docs) |

---

## Docker Deployment

This project has been successfully built and executed using Docker Desktop.

### Docker Image

**Docker Hub Repository:**

[https://hub.docker.com/r/haniaeman2026/student-ml-app](https://hub.docker.com/r/haniaeman2026/student-ml-app)

### Pull the Docker Image

```bash
docker pull haniaeman2026/student-ml-app:latest
```

### Run the Container

```bash
docker run -d --name student-ml-container -p 8080:8080 haniaeman2026/student-ml-app:latest
```

### Check Running Containers

```bash
docker ps
```

### Access the Application

```text
http://localhost:8080
```

### Access API Documentation

```text
http://localhost:8080/docs
```

### Docker Build Command

To build the image locally:

```bash
docker build --no-cache -t student-ml-app:latest .
```

### Docker Image Information

| Property       | Value                  |
| -------------- | ---------------------- |
| Image Name     | `student-ml-app`       |
| Image Tag      | `latest`               |
| Container Name | `student-ml-container` |
| Host Port      | `8080`                 |
| Container Port | `8080`                 |
| Base Image     | `python:3.12-bookworm` |

---

## Project Links

\<div align="center">

\<a href="[https://github.com/haniaeman2026-pixel/Student_MLAPP](https://github.com/haniaeman2026-pixel/Student_MLAPP)">   \<img src="[https://img.shields.io/badge/GitHub-View%20Source%20Code-181717?style=for-the-badge&logo=github&logoColor=white](https://img.shields.io/badge/GitHub-View%20Source%20Code-181717?style=for-the-badge\&logo=github\&logoColor=white)" /> \</a>

\<a href="[https://hub.docker.com/r/haniaeman2026/student-ml-app](https://hub.docker.com/r/haniaeman2026/student-ml-app)">   \<img src="[https://img.shields.io/badge/Docker%20Hub-View%20Image-2496ED?style=for-the-badge&logo=docker&logoColor=white](https://img.shields.io/badge/Docker%20Hub-View%20Image-2496ED?style=for-the-badge\&logo=docker\&logoColor=white)" /> \</a>

\</div>

## Learning Outcomes

Through this project, the following practical skills were demonstrated:

- Developing a machine learning application using Python.
- Training and saving a Scikit-learn model.
- Building a backend using FastAPI.
- Managing Python project dependencies.
- Creating and configuring a Dockerfile.
- Building Docker images.
- Running and managing Docker containers.
- Publishing a Docker image to Docker Hub.
- Accessing an application through a container port.

## Future Improvements

- Add model evaluation metrics.
- Use a larger, validated student-performance dataset.
- Improve input validation and error handling.
- Add prediction history.
- Develop a dedicated frontend interface.
- Implement automated testing and CI/CD.

---

\<div align="center">

### Developed By

\<img src="[https://capsule-render.vercel.app/api?type=rect&height=100&color=0:07111F,50:142D4E,100:2563EB&text=HANIA%20EMAN&fontSize=35&fontColor=FFFFFF&animation=fadeIn&fontAlignY=55](https://capsule-render.vercel.app/api?type=rect\&height=100\&color=0:07111F,50:142D4E,100:2563EB\&text=HANIA%20EMAN\&fontSize=35\&fontColor=FFFFFF\&animation=fadeIn\&fontAlignY=55)" width="100%" />

**AI & Data Science | Python Development | Machine Learning**

\<br/>

\<a href="[https://github.com/haniaeman2026-pixel](https://github.com/haniaeman2026-pixel)">
&#x20; \<img src="[https://img.shields.io/badge/GitHub-haniaeman2026--pixel-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-haniaeman2026--pixel-181717?style=for-the-badge\&logo=github)" />
\</a>

\<br/>\<br/>

*Building practical solutions with Machine Learning and AI.*

\<img src="[https://capsule-render.vercel.app/api?type=waving&height=120&section=footer&color=0:2563EB,50:102A43,100:07111F](https://capsule-render.vercel.app/api?type=waving\&height=120\&section=footer\&color=0:2563EB,50:102A43,100:07111F)" width="100%" />

\</div>
