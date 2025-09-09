from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import joblib
import numpy as np

# Replace with your actual feature names from kerala.csv
class FloodInput(BaseModel):
    rainfall: float
    river_level: float
    soil_moisture: float
    humidity: float
    temperature: float
    wind_speed: float
    pressure: float
    evaporation: float
    infiltration: float
    runoff: float
    groundwater: float
    land_use: float
    slope: float
    vegetation: float

model = joblib.load("model.pkl")

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Flood Prediction API is running"}

@app.post("/predict")
def predict(data: FloodInput):
    features = np.array([[data.rainfall, data.river_level, data.soil_moisture,
                          data.humidity, data.temperature, data.wind_speed,
                          data.pressure, data.evaporation, data.infiltration,
                          data.runoff, data.groundwater, data.land_use,
                          data.slope, data.vegetation]])
    prediction = model.predict(features)
    return {"flood_risk": int(prediction[0])}
