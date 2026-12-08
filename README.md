 <div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&height=230&color=0:07111F,30:102A43,65:1D4E89,100:2563EB&text=STUDENT%20ML%20APP&fontSize=48&fontColor=FFFFFF&fontAlignY=38&desc=Machine%20Learning%20%7C%20FastAPI%20%7C%20Docker&descAlignY=58&descSize=17&animation=fadeIn" />

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=21&duration=3000&pause=1000&color=38BDF8&center=true&vCenter=true&width=700&lines=Student+Marks+Prediction+Application;Machine+Learning+Powered+Solution;Built+with+Python+and+FastAPI;Containerized+with+Docker" alt="Typing SVG" />

<br/>

<img src="https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white" />
<img src="https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white" />
<img src="https://img.shields.io/badge/Scikit--Learn-Machine%20Learning-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white" />
<img src="https://img.shields.io/badge/Docker-Containerization-2496ED?style=for-the-badge&logo=docker&logoColor=white" />

<br/><br/>

<img src="https://img.shields.io/badge/Model-Linear%20Regression-8B5CF6?style=flat-square" />
<img src="https://img.shields.io/badge/API-REST-0EA5E9?style=flat-square" />
<img src="https://img.shields.io/badge/Status-Completed-22C55E?style=flat-square" />

</div>

---

## 01. Project Overview

**Student ML App** is a machine learning-based application designed to predict student marks based on the number of study hours.

The application uses a **Linear Regression** model developed with Scikit-learn and integrates it with a FastAPI backend to provide prediction functionality.

The project also demonstrates practical Docker containerization, including building Docker images and running application containers.

## 02. Key Features

- **Machine Learning:** Predicts student marks using Linear Regression.
- **FastAPI Backend:** Provides API-based application functionality.
- **Model Training:** Trains the model through a dedicated Python script.
- **Model Persistence:** Saves the trained model in `.pkl` format.
- **Docker Integration:** Packages the application and dependencies into a Docker image.
- **API Documentation:** Supports interactive Swagger documentation.
- **Container Execution:** Runs the application inside a Docker container.

## 03. Technology Stack

| Technology | Application |
|---|---|
| Python 3.12 | Core development |
| FastAPI | Backend framework |
| Scikit-learn | Machine learning |
| Linear Regression | Prediction algorithm |
| NumPy | Numerical computation |
| Joblib | Model persistence |
| Uvicorn | ASGI server |
| Docker | Containerization |

## 04. Project Structure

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

## 05. Machine Learning Workflow

```text
       STUDY HOURS
            |
            v
     INPUT PROCESSING
            |
            v
    TRAINED ML MODEL
            |
            v
    LINEAR REGRESSION
            |
            v
     MARKS PREDICTION
```

**Model Configuration**

- Input Feature: Study Hours
- Target Variable: Student Marks
- Algorithm: Linear Regression
- Training File: `train_model.py`
- Saved Model: `model/student_model.pkl`

*Note: The included dataset is illustrative and is intended to demonstrate the machine learning workflow, not to provide validated academic predictions.*

## 06. Installation & Setup

**Step 1 — Clone Repository**

```bash
git clone https://github.com/haniaeman2026-pixel/Student_MLAPP.git
cd Student_MLAPP
```

**Step 2 — Create Virtual Environment**

```bash
python -m venv .venv
```

Activate on Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

**Step 3 — Install Dependencies**

```bash
pip install -r requirements.txt
```

**Step 4 — Train the Model**

```bash
python train_model.py
```

**Step 5 — Start FastAPI Server**

```bash
uvicorn main:app --host 0.0.0.0 --port 8080
```

**Step 6 — Access Application**

| Service | Address |
|---|---|
| Application | `http://localhost:8080` |
| Swagger Documentation | `http://localhost:8080/docs` |

---

## 07. Docker Implementation

The application was successfully containerized using Docker Desktop.

**Docker Build**

```bash
docker build --no-cache -t student-ml-app:latest .
```

**Run Docker Container**

```bash
docker run -d --name student-ml-container -p 8080:8080 student-ml-app:latest
```

**Verify Running Container**

```bash
docker ps
```

**Docker Configuration**

| Configuration | Value |
|---|---|
| Image Name | `student-ml-app` |
| Image Tag | `latest` |
| Container Name | `student-ml-container` |
| Base Image | `python:3.12-bookworm` |
| Host Port | `8080` |
| Container Port | `8080` |

**Docker Workflow**

```text
       PROJECT FILES
             |
             v
        DOCKERFILE
             |
             v
        DOCKER BUILD
             |
             v
       DOCKER IMAGE
             |
             v
      DOCKER CONTAINER
             |
             v
       RUNNING APP
```

## 08. Skills Demonstrated

- Python application development
- Machine learning model development
- Data preprocessing and numerical computing
- FastAPI backend development
- REST API fundamentals
- Model training and serialization
- Dockerfile configuration
- Docker image creation
- Container lifecycle management
- Application execution through port mapping

## 09. Future Enhancements

- Integrate a larger and validated dataset.
- Add model evaluation metrics.
- Improve API validation and error handling.
- Introduce prediction history.
- Develop a dedicated frontend dashboard.
- Add automated testing and CI/CD integration.

---

## 10. Project Repository

<div align="center">

<a href="https://github.com/haniaeman2026-pixel/Student_MLAPP">
<img src="https://img.shields.io/badge/EXPLORE%20PROJECT-GITHUB-181717?style=for-the-badge&logo=github&logoColor=white" />
</a>

</div>

---

<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&height=130&color=0:07111F,50:142D4E,100:2563EB&text=DEVELOPED%20BY&fontSize=22&fontColor=CBD5E1&fontAlignY=32&desc=HANIA%20EMAN&descSize=38&descAlignY=72&animation=fadeIn" />

**AI & Data Science | Python Development | Machine Learning**

<a href="https://github.com/haniaeman2026-pixel">
<img src="https://img.shields.io/badge/GitHub-haniaeman2026--pixel-181717?style=for-the-badge&logo=github" />
</a>

<br/><br/>

*Building intelligent solutions through code, data and innovation.*

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&height=120&section=footer&color=0:2563EB,50:102A43,100:07111F" />

</div>
