# 🌊 Flood Prediction Web App (FastAPI + Vanilla JS)

A simple, end-to-end web app for flood risk prediction:

- **Backend:** FastAPI serving a `/predict` endpoint that loads a trained `scikit-learn` model (`model.pkl`)
- **Frontend:** Plain HTML/CSS/JS (14 inputs, vertical form), calls the API and displays the predicted risk
- **Model:** Trained in a Jupyter notebook (Decision Tree as example), exported via `joblib`

> Prediction response: `{"flood_risk": 0}` (low) or `{"flood_risk": 1}` (high).

---

## ✨ Features

- FastAPI REST endpoint (`/predict`)
- CORS-enabled for local development
- Swagger docs at `/docs`
- Clean vertical form with 14 numeric fields
- Sample test commands for **PowerShell** and **curl**

---

## 📁 Project Structure

flood-prediction-web/
├─ backend/
│ ├─ app.py # FastAPI app (CORS + /predict)
│ ├─ model.pkl # Trained model (exported from notebook)
│ └─ test_api.py # Optional Python script to test the API
│
├─ frontend/
│ ├─ index.html # 14-field vertical form
│ ├─ style.css
│ └─ script.js # fetch() to backend /predict
│
├─ data/
│ └─ kerala.csv # (Optional) dataset used to train
│
├─ flood-prediction-model.ipynb # Training notebook
├─ requirements.txt
└─ README.md

yaml
Copy code

---

## 🧰 Requirements

Create a `requirements.txt` like:

fastapi
uvicorn
scikit-learn
numpy
pandas
joblib
requests

yaml
Copy code

---

## ⚙️ Setup

> Use a virtual environment to keep dependencies isolated.

### 1) Clone & enter the project

```bash
git clone https://github.com/your-username/flood-prediction-web.git
cd flood-prediction-web
2) Create & activate venv
Windows (PowerShell):

powershell
Copy code
python -m venv venv
.\venv\Scripts\Activate.ps1
macOS/Linux:

bash
Copy code
python3 -m venv venv
source venv/bin/activate
3) Install dependencies
bash
Copy code
pip install -r requirements.txt
🧠 Exporting the Model (model.pkl)
Open flood-prediction-model.ipynb and at the end add:

python
Copy code
import joblib

# Suppose `model` is your trained sklearn estimator
# and `X` is the training DataFrame with 14 features in the final order you want.
print("Model n_features_in_:", getattr(model, "n_features_in_", "unknown"))
try:
    print("Feature names:", list(model.feature_names_in_))
except Exception:
    pass

joblib.dump(model, "backend/model.pkl")
print("Saved to backend/model.pkl")
Important: Your API expects 14 features in a specific order. Make sure the order in the frontend matches the training order of your model.
If your estimator supports feature_names_in_, use it to verify the names and order.

🚀 Running the Backend
From the project root (or backend/), run:

bash
Copy code
uvicorn backend.app:app --reload
You should see something like:

nginx
Copy code
Uvicorn running on http://127.0.0.1:8000
API root: http://127.0.0.1:8000/

Swagger docs: http://127.0.0.1:8000/docs

🌐 Running the Frontend
Open frontend/index.html in your browser.

Tip: If your browser blocks local script requests, serve the frontend with a simple HTTP server or VS Code Live Server.

Python simple server (from frontend/):

bash
Copy code
python -m http.server 5500
Then visit: http://127.0.0.1:5500