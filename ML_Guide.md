# Transito — Simple ML Guide & Implementation Plan (Beginner Friendly)

This guide explains how to build the 2 ML features in the simplest possible way, using basic Python and standard tools (`scikit-learn` and `pandas`).

---

## 💡 What Are We Building?

1. **Best Route & Less Time Finder**: Predicts how many minutes a bus will take to travel from Stop A to Stop B, and recommends the fastest route.
2. **Traffic Hours Analyzer**: Identifies which hours of the day (e.g., 9 AM to 11 AM) have heavy traffic and slow bus speeds.

---

## 🛠️ High-Level Picture

```
┌─────────────────────────┐
│ 1. Collect Data         │ Save completed trips from MongoDB to CSV / database
└────────────┬────────────┘
             │
┌────────────▼────────────┐
│ 2. Train Simple Model   │ Use Python (RandomForest / LinearRegression)
└────────────┬────────────┘
             │
┌────────────▼────────────┐
│ 3. Create Simple API    │ Python FastAPI or Flask with 2 simple endpoints
└────────────┬────────────┘
             │
┌────────────▼────────────┐
│ 4. Connect to Backend   │ Express backend calls Python API and sends data to Frontend
└─────────────────────────┘
```

---

## 📊 Feature 1: Route Travel Time & Best Route

### The Idea
Every time a bus finishes a trip between stops, we save:
- Which route (`route_id`)
- Distance in km (`distance_km`)
- Time of day (`hour`: 0 to 23)
- Day of week (`day_of_week`: 0 = Monday, 6 = Sunday)
- **Actual travel time in minutes (`duration_minutes`)** ← *What we want to predict!*

### The Model (Python - `scikit-learn`)
We use a simple `RandomForestRegressor`:

```python
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
import joblib

# 1. Load historical trip records
data = pd.read_csv("trip_history.csv")

# 2. Inputs (X) and Output (y)
X = data[['route_id_num', 'distance_km', 'hour', 'day_of_week', 'num_stops']]
y = data['duration_minutes']

# 3. Train model
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
model = RandomForestRegressor(n_estimators=100)
model.fit(X_train, y_train)

# 4. Save trained model to file
joblib.dump(model, "travel_time_model.pkl")
```

### How to Pick the "Best Route"
If there are 2 routes from Stop A to Stop B:
1. Predict travel time for Route 1 and Route 2 using the model.
2. Add the waiting time for the next bus on each route.
3. **The route with the lowest `(Predicted Time + Wait Time)` is the "Best Route"**.

---

## 🚦 Feature 2: Analyze Traffic Hours

### The Idea
You don't need complex neural networks for this. We simply calculate the **Average Speed** for each hour of the day across all trips on a route.

$$\text{Speed} = \frac{\text{Distance in km}}{\text{Time in hours}}$$

### How it works (Simple Python Logic):
```python
import pandas as pd

# Group trip data by Route and Hour of day
data = pd.read_csv("trip_history.csv")
data['speed_kmh'] = data['distance_km'] / (data['duration_minutes'] / 60)

# Calculate average speed per hour
traffic_by_hour = data.groupby(['route_id', 'hour'])['speed_kmh'].mean().reset_index()

# Classify traffic based on speed:
def get_traffic_level(avg_speed):
    if avg_speed < 15:
        return "Heavy Traffic (Red)"
    elif avg_speed < 25:
        return "Moderate Traffic (Yellow)"
    else:
        return "Normal / Free Flow (Green)"

traffic_by_hour['status'] = traffic_by_hour['speed_kmh'].apply(get_traffic_level)
```

### Output:
The API returns a 24-hour summary for any route:
- `08:00 - 10:00`: **Heavy Traffic** (Avg Speed: 12 km/h)
- `11:00 - 16:00`: **Normal Traffic** (Avg Speed: 32 km/h)
- `17:00 - 20:00`: **Heavy Traffic** (Avg Speed: 14 km/h)

---

## 🚀 Step-by-Step Implementation Plan

### Step 1: Backend Data Export (Node.js)
- When a driver completes a trip (`End Trip`), save a trip summary document:
  ```json
  {
    "routeId": "64bfa...",
    "distanceKm": 8.5,
    "numStops": 12,
    "hour": 9,
    "dayOfWeek": 2,
    "durationMinutes": 32
  }
  ```

### Step 2: Python API Setup (FastAPI)
Create a small Python folder `ml_service/`:
```
ml_service/
├── main.py
├── travel_time_model.pkl
└── requirements.txt  (fastapi, uvicorn, scikit-learn, pandas, joblib)
```

In `main.py`:
```python
from fastapi import FastAPI
import joblib

app = FastAPI()
model = joblib.load("travel_time_model.pkl")

@app.post("/predict-time")
def predict_time(data: dict):
    features = [[data['route_id_num'], data['distance_km'], data['hour'], data['day_of_week'], data['num_stops']]]
    pred = model.predict(features)
    return {"predicted_duration_minutes": round(pred[0], 1)}
```

### Step 3: Connect Express Backend to Python
In your Node.js backend (`src/services/ml.service.js`):
```js
import axios from 'axios';

export const getPredictedTripTime = async (tripData) => {
  try {
    const res = await axios.post('http://localhost:8000/predict-time', tripData);
    return res.data.predicted_duration_minutes;
  } catch (error) {
    // Fallback: simple formula (distance / 20 km/h * 60)
    return (tripData.distance_km / 20) * 60;
  }
};
```

### Step 4: Show on Frontend
1. **Commuter Search Results**:
   - Show green badge: `"⭐ Fastest Route (Est. 24 mins)"`
2. **Route Details Page**:
   - Show a simple bar chart or list:
     - 🔴 Morning Rush: 8:30 AM – 10:30 AM
     - 🟢 Afternoon: Smooth Flow
     - 🔴 Evening Rush: 5:30 PM – 8:00 PM
