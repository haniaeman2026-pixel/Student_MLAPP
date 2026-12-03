
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi.responses import HTMLResponse
from fastapi import Request
from pydantic import BaseModel, Field
import joblib
import numpy as np
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI(title="StudentIQ API")

app.mount(
    "/static",
    StaticFiles(directory=BASE_DIR / "static"),
    name="static"
)

templates = Jinja2Templates(
    directory=str(BASE_DIR / "templates")
)

model = joblib.load(BASE_DIR / "model" / "student_model.pkl")


class PredictionInput(BaseModel):
    study_hours: float = Field(ge=0, le=24)


@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={"request": request}
    )


@app.post("/api/predict")
async def predict(data: PredictionInput):
    prediction = float(
        model.predict(
            np.array([[data.study_hours]])
        )[0]
    )

    return {
        "study_hours": data.study_hours,
        "predicted_marks": round(
            max(0, min(100, prediction)), 1
        )
    }
