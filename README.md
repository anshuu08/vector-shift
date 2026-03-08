# VectorShift Pipeline Builder

## Quick Start

### 1. Backend (Terminal 1)
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```
Backend runs at: http://localhost:8000

### 2. Frontend (Terminal 2)
```bash
cd frontend
npm install
npm start
```
Frontend runs at: http://localhost:3000

---

## Features
- Drag nodes from the left panel onto the canvas
- Connect nodes by dragging from one handle to another
- Text node auto-resizes and creates handles for `{{variables}}`
- Click **Submit Pipeline** to analyze the graph via the backend
