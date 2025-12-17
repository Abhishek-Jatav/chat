# Gemini Chatbot (Next.js + NestJS)

A simple Gemini-powered chatbot with support for **text chat**, **PDF/TXT document Q&A**, and **image-based queries**, built using a modern full‑stack setup.

---

## 🧱 Tech Stack

### Frontend

* **Next.js (App Router)**
* **React (Client Components)**
* **Tailwind CSS**

### Backend

* **NestJS**
* **Google Gemini API** (`@google/generative-ai`)
* **Multer** (file uploads)
* **pdf-parse** (PDF text extraction)

### Storage

* ❌ No database for chat state
* ✅ In‑memory chat context (`Map`)

---

## ✨ Features

* 🔹 Text-based chat with Gemini
* 📄 Upload **PDF / TXT** files and ask questions
* 🖼 Upload **PNG / JPG** images for visual queries
* 🔄 New Chat resets full context
* 🌙 Responsive UI with dark mode support
* ⚡ No chat persistence (session-based only)

---

## 📂 Project Structure

### Backend (`gemini-backend`)

```
src/
 ├── chat/
 │   ├── chat.controller.ts
 │   ├── chat.service.ts
 │   ├── chat.store.ts
 │   └── chat.module.ts
 ├── app.module.ts
 └── main.ts
```

### Frontend (`gemini-frontend`)

```
app/
 └── page.tsx
```

---

## ⚙️ Backend Setup

### 1️⃣ Install dependencies

```bash
cd gemini-backend
npm install
```

### 2️⃣ Environment variables

Create a `.env` file:

```
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
PORT=3000
```

> Make sure **Generative Language API** is enabled for the key.

### 3️⃣ Run backend

```bash
npm run start:dev
```

Backend runs on:

```
http://localhost:3000
```

---

## 🎨 Frontend Setup

### 1️⃣ Install dependencies

```bash
cd gemini-frontend
npm install
```

### 2️⃣ Run frontend

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:3001 (or next available port)
```

---

## 🔌 API Endpoints

### ➕ Create New Chat

```
POST /new-chat
```

Response:

```json
{ "chatId": "uuid" }
```

---

### 💬 Send Message

```
POST /chat
```

Body:

```json
{
  "chatId": "uuid",
  "message": "Hello"
}
```

---

### 📎 Upload File

```
POST /upload
```

Form‑Data:

* `chatId`: string
* `file`: PDF / TXT / PNG / JPG

---

## 🧪 Testing

You can test APIs using:

* Thunder Client
* Postman
* Frontend UI

### Recommended Test Flow

1. Create new chat
2. Upload document or image
3. Ask questions
4. Click **New Chat** to reset

---

## ⚠️ Notes & Limitations

* Chat context is stored **in memory** (lost on server restart)
* Not suitable for multi-instance deployments
* File size limits depend on Multer defaults

---

## 🚀 Optional Deployment

* **Frontend**: Vercel / Netlify
* **Backend**: Render / Railway

> Ensure backend supports large payloads if using PDFs/images.

---

## 🧠 Future Improvements

* Persistent chat storage (DB / Redis)
* Streaming responses
* Auth & user sessions
* Model selector
* Rate limiting

---

## 👨‍💻 Author

Built step‑by‑step as a learning‑focused full‑stack Gemini integration project.

---

✅ Clean • Minimal • Educational
