# main.py

# from pyexpat import features

import numpy as np
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression

# Creating the FastAPI app
app = FastAPI(title="Iris Classifier API")

# Allowing React (running on port 3000) to talk to us
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Machine Learning part - explained below
iris = load_iris()  # loads the famous 150-flower dataset
X = iris.data  # the 4 measurements
y = iris.target  # the correct species (0, 1, 2)

model = LogisticRegression()  # simple ML model
model.fit(X, y)  # "teach" the model with the data


# 4. What data we expect from React
class FlowerInput(BaseModel):
    sepal_length: float
    sepal_width: float
    petal_length: float
    petal_width: float


# Home page (just to check)
@app.get("/")
def home():
    return {"message": "Iris ML API is running! Go to /docs to test"}


# The prediction endpoint
@app.post("/predict")
def predict(flower: FlowerInput):
    # Converting the 4 numbers into the shape the model expects
    features = np.array(
        [
            [
                flower.sepal_length,
                flower.sepal_width,
                flower.petal_length,
                flower.petal_width,
            ]
        ]
    )
    prediction = model.predict(features)[0]  # model gives 0, 1 or 2
    species = iris.target_names[prediction]  # converting number to name
    return {"predicted_species": species}
