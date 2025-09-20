# VectorShift Pipeline Builder

This project is a **pipeline builder tool** where users can drag and drop nodes (Input, Output, LLM, Text, API, etc.), connect them to form a directed acyclic graph (DAG), and submit the pipeline for validation.

The backend validates the pipeline and checks if it forms a valid DAG.

---

## 📂 Project Structure

```
.
├── backend/          # FastAPI backend
│   └── main.py
└── frontend/         # React + Vite + TypeScript frontend
    ├── components/   # Custom node components
    ├── services/     # API service (pipeline submission)
    ├── App.tsx
    └── ...
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <repo-url>
cd vectorshift-pipeline-builder
```

---

### 2. Backend Setup (FastAPI + Uvicorn)

**Install dependencies:**

```bash
pip install fastapi uvicorn networkx
```

**Run the backend server:**

```bash
cd backend
uvicorn main:app --reload --port 8000
```

The backend will be available at:

```
http://127.0.0.1:8000
```

---

### 3. Frontend Setup (React + Vite + TypeScript)

**Install dependencies:**

```bash
cd frontend
npm install
```

**Run the frontend dev server:**

```bash
npm run dev
```

The frontend will be available at:

```
http://127.0.0.1:5173
```

---

## 🧩 Usage

1. Open the frontend in the browser.
2. Drag and drop nodes from the sidebar (Input, Output, LLM, Text, Date, Random, Math, API, Log).
3. Connect nodes by dragging edges between ports.
4. Click **Submit Pipeline**.
5. The backend will respond with:

   * Number of nodes
   * Number of edges
   * Whether the graph is a **valid DAG**

---

## ✅ Example Response

On submitting a pipeline:

```json
{
  "num_nodes": 5,
  "num_edges": 4,
  "is_dag": true
}
```

---

## 📌 Notes

* Backend runs on port **8000**.
* Frontend runs on port **5173**.
* CORS is enabled in backend to allow frontend requests.
* No database or external API integration is required.
