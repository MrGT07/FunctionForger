# FunctionForger ⚡  

FunctionForger is a portfolio project that generates **function/method definitions** written in **Java** or **React/JavaScript** based on user prompts and reference files.  

It leverages **Spring AI**, **OpenAI models**, and **Redis Vector Store** (for Retrieval Augmented Generation – RAG) to provide context-aware, production-quality function scaffolds.  

---

## 🚀 Features
- ✨ Generate **Java methods** or **React/JS functions** from natural language prompts.  
- 📂 Upload reference files for **contextual generation** (RAG with Redis).  
- 📑 Automatic **token usage logging** and response metadata.  
- ⚡ Backend powered by **Spring Boot 3 + Spring AI**.  
- 🎨 Simple **frontend with React** for user interaction.  

---

## 🛠️ Tech Stack
**Backend**
- Java 21  
- Spring Boot 3.5.5    
- Spring AI (OpenAI + VectorStore)  
- Redis Stack (for embeddings and similarity search)  

**Frontend**
- React + Vite  
- TailwindCSS + Shadcn UI  
- Prism.js (syntax highlighting)  
- React Markdown (for rendering)  

---

## ⚡ Setup & Run  

### 1️⃣ Clone the repo  
```bash
git clone https://github.com/<your-username>/FunctionForger.git
cd FunctionForger

docker run -d --name redis-stack -p 6379:6379 redis/redis-stack:latest

cd spring-ai-demo
# REPLACE YOUR OPEN AI API KEY WITH ${OPENAI_API_KEY}
./mvnw spring-boot:run

cd frontend
npm install
npm run dev
```
Now open 👉 http://localhost:5173

## 🎯 How It Works

- User enters a prompt describing the function they want.

- User uploads reference files.

- Backend stores file embeddings in Redis Vector DB.

- RAG retrieves relevant snippets → combined with prompt.

- OpenAI generates function code (Java/JS).

- Frontend renders result with syntax highlighting.

---

## 🙌 Acknowledgments
If this project helps you avoid writing boilerplate code at 2 AM,  
then my mission is accomplished.  
If it *creates* more bugs than it solves… well, that’s just job security. 😅  

Thanks for checking out **FunctionForger**!
