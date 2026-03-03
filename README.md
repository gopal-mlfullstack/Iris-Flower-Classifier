# Iris Flower Classifier
## Features
- User-Friendly input from built with React
- Rest API intergration using FastAPI
- Real-time prediction display
- JSON-based API communication

## How to Run
1. Start FastAPI backend: `uvicorn main:app --reload`
2. Start React frontend: `npm start`
3. Open `http://localhost:3000` in browser

## Project Structure
- `/frontend` -> React UI
- `/backend` -> FastAPI server + ML model

## API Endpoint
`POST /predict` -> Returns prediction based on user input data

## Goal
Demonstrates full-stack integration of React + FastAPI with simple ML model.
