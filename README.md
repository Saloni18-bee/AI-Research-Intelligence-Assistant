# AI Research Intelligence Assistant

An AI-powered Research Intelligence Assistant that enables researchers, students, and professionals to upload research papers, ask questions, generate summaries, identify research gaps, compare papers, and receive future research recommendations using Retrieval-Augmented Generation (RAG) and AI Agents.

---

## 🚀 Features

### 📄 Document Management
- Upload research papers in:
  - PDF
  - TXT
  - Markdown (.md)
- View uploaded documents
- Track upload status

### 🔍 Research Question Answering
- Ask questions about uploaded papers
- Retrieve relevant document chunks using RAG
- Generate AI-powered answers
- Display source references and citations

### 🤖 AI Research Agents

#### 1. Summary Agent
Generates:
- Research Objective
- Methodology
- Key Findings
- Conclusion

#### 2. Research Gap Agent
Identifies:
- Existing Work
- Limitations
- Unexplored Areas
- Potential Research Opportunities

#### 3. Recommendation Agent
Suggests:
- Future Research Directions
- Potential Improvements
- New Datasets
- Alternative Approaches

#### 4. Comparison Agent
Compares multiple papers based on:
- Objectives
- Methodologies
- Results
- Strengths
- Weaknesses

---

# 🏗️ System Architecture

```text
Frontend (React)
        │
        ▼
REST API Layer (Express.js)
        │
 ┌──────┴──────┐
 ▼             ▼
Document     AI Agents
Service
 ▼
Parser Service
 ▼
Chunking Service
 ▼
Embedding Service
 ▼
Vector Database
(ChromaDB)
 ▼
Retrieval Layer
 ▼
Gemini/OpenAI
 ▼
Response + Citations
```

---

# 🛠️ Technology Stack

## Frontend
- React.js
- Vite
- Axios
- CSS

## Backend
- Node.js
- Express.js

## Database
- MongoDB Atlas

## Vector Database
- ChromaDB

## AI Models
- Google Gemini
- OpenAI (Optional)

## Deployment
- Vercel (Frontend)
- Render (Backend)

---

# 📁 Project Structure

```text
AI-Research-Intelligence-Assistant/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/
│   │   └── styles/
│   │
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── uploads/
│   │
│   ├── package.json
│   └── .env
│
├── docs/
│   ├── API-DOCUMENTATION.md
│   ├── ADR-001.md
│   ├── ADR-002.md
│   └── Scalability-Design.md
│
└── README.md
```

---

# ⚙️ Installation

## 1. Clone Repository

```bash
git clone https://github.com/yourusername/AI-Research-Intelligence-Assistant.git

cd AI-Research-Intelligence-Assistant
```

---

## 2. Backend Setup

```bash
cd backend

npm install
```

Create `.env`

```env
PORT=5000

MONGO_URI=your_mongodb_connection

GEMINI_API_KEY=your_gemini_api_key

CHROMA_URL=http://localhost:8000
```

Run backend:

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

---

## 3. Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# 📚 API Endpoints

## Health Check

### GET /health

Response

```json
{
  "status": "OK"
}
```

---

## Upload Document

### POST /documents

Request

```form-data
file : research-paper.pdf
```

Response

```json
{
  "success": true,
  "document": {
    "_id": "123",
    "fileName": "paper.pdf"
  }
}
```

---

## Query Documents

### POST /query

Request

```json
{
  "question": "What is the main contribution?"
}
```

Response

```json
{
  "answer": "..."
}
```

---

## Generate Summary

### POST /agent/summary

Request

```json
{
  "text": "paper content"
}
```

---

## Identify Research Gaps

### POST /agent/gaps

Request

```json
{
  "text": "paper content"
}
```

---

## Future Recommendations

### POST /agent/recommendations

Request

```json
{
  "text": "paper content"
}
```

---

## Compare Papers

### POST /agent/compare

Request

```json
{
  "paperA": "...",
  "paperB": "..."
}
```

---

# 🔄 RAG Pipeline

```text
Research Paper
      │
      ▼
Text Extraction
      │
      ▼
Chunking
      │
      ▼
Embeddings
      │
      ▼
ChromaDB Storage
      │
      ▼
User Question
      │
      ▼
Similarity Search
      │
      ▼
Top-K Chunks
      │
      ▼
Gemini/OpenAI
      │
      ▼
Answer + Citations
```

---

# 📈 Scalability Design

Current Target:

```text
100 Papers
```

Future Target:

```text
100,000+ Papers
```

Scalability Strategy:

- Background document processing
- Asynchronous embedding generation
- Distributed vector search
- ChromaDB → Qdrant/Pinecone migration
- Redis caching
- Load balancing
- Horizontal API scaling
- Monitoring & logging
- Cost optimization

---

# 🔒 Security

- Helmet.js
- CORS Protection
- File Validation
- Input Sanitization
- Environment Variables
- API Rate Limiting

---

# 🐳 Docker Support

Build backend:

```bash
docker build -t research-backend .
```

Run container:

```bash
docker run -p 5000:5000 research-backend
```

---

# 📊 Future Improvements

- Hybrid Search
- Re-ranking
- Multi-Agent Collaboration
- Document Versioning
- User Authentication
- Dashboard Analytics
- Real-time Notifications
- Kubernetes Deployment

---

# 📸 Demo

### Upload Paper

- Upload PDF/TXT/MD files

### Ask Questions

- Natural language research queries

### Generate Insights

- Summary
- Research Gaps
- Recommendations
- Comparisons

---

# 👨‍💻 Author

Saloni Chandel

B.Tech Computer Science Engineering

National Institute of Technology Uttarakhand

---

