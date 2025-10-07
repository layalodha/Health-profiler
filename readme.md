<!-- PROJECT HEADER -->
<h1 align="center">🧠 AI-Powered Health Risk Profiler</h1>

<p align="center">
  <em>Analyze lifestyle data and generate smart, AI-driven health insights ⚕️</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Backend-Node.js-green?style=for-the-badge&logo=node.js" />
  <img src="https://img.shields.io/badge/Framework-Express.js-black?style=for-the-badge&logo=express" />
  <img src="https://img.shields.io/badge/OCR-Tesseract.js-orange?style=for-the-badge&logo=ai" />
  <img src="https://img.shields.io/badge/AI-Groq%20API-yellow?style=for-the-badge&logo=openai" />
  <img src="https://img.shields.io/badge/Language-JavaScript-blue?style=for-the-badge&logo=javascript" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Made%20with%20❤️%20by-Laya%20Lodha-pink?style=for-the-badge" />
</p>

---

## 🩺 Overview

This project is an **AI-powered backend service** that analyzes user lifestyle survey responses — either typed text 📝 or a scanned image 🖼️ — to:

- ✅ Extract and parse information using **OCR**
- 🧮 Calculate a **health risk profile**
- 💬 Generate **personalized, non-diagnostic recommendations** using an AI model via **Groq API**

---

## 🧭 Architecture Overview

```bash
    ┌──────────────┐
    │  User Input  │
    │ (Text/Image) │
    └──────┬───────┘
           │
           ▼
   🧠 OCR Engine (Tesseract.js)
           │
           ▼
  🧩 Data Parser (Regex / NLP)
           │
           ▼
  💬 Groq API (Llama 3 Model)
           │
           ▼
    📦 JSON Recommendations
```

---

## ⚙️ Tech Stack

| Component | Technology |
|------------|-------------|
| 🌐 Backend | Node.js + Express.js |
| 🤖 AI #1 (OCR) | Tesseract.js |
| 💡 AI #2 (LLM) | Groq API (Llama 3) |
| 🔒 Env Management | dotenv |
| 🧪 Testing | Postman / curl |

---

## 🚀 Installation & Setup

### 🧩 Prerequisites

- Node.js **v18+**
- npm (comes with Node.js)

---

### 🧠 Steps to Run the Project


# 1️⃣ Clone the repository
```bash
git clone <your-repo-url>
cd health-profiler
```
# 2️⃣ Move to the backend directory
```bash
cd server
```

# 3️⃣ Install dependencies
```bash
npm install
```
Create a .env file in /server and add your Groq API key:

# /server/.env
```bash
GROQ_API_KEY=YOUR_GROQ_API_KEY_HERE
```
Start the backend server:

```bash
npm start
```
✅ Server running on:
👉 http://localhost:5001

# 🌐 API Usage
## 🧾 1. Text Input Example
```bash
curl -X POST http://localhost:5001/api/profile \
-Header: "Content-Type: application/json" \
-body: '{
  "text": "age: 42\nsmoker: yes\nexercise: rarely\ndiet: high sugar"
}'
```
## 🖼️ 2. Image Input Example
![alt text](<readmeImage/Screenshot 2025-10-03 at 21.19.16.png>)


# Save a survey image as test.png in your current directory
```bash
curl -X POST http://localhost:5001/api/profile
```
```bash
-F "surveyImage=@test.png"
```
## 🔬 3. Testing with Postman
🧾 Text Request:
```bash
Method: POST
URL: http://localhost:5001/api/profile
Body: raw → JSON
json
{
  "text": "age: 42\nsmoker: yes\nexercise: rarely\ndiet: high sugar"
}
```
🖼️ Image Request:
```bash
Method: POST
URL: http://localhost:5001/api/profile
Body: form-data
Key: surveyImage (Type: File)
Value: <upload your image file>
🤖 AI Prompt Engineering
Final Prompt sent to Groq API:
```
```bash
Based on these health risk factors: {factors}.
Generate 2-3 simple, non-diagnostic recommendations.
IMPORTANT: Return ONLY a valid JSON array of strings, like this:
["Recommendation 1", "Recommendation 2"]
```
```bash
Refinement Note:

Added IMPORTANT: Return ONLY a valid JSON array... to enforce output shaping, ensuring machine-readable responses for JSON.parse().
```
# ⚠️ Known Issues
Issue	Description
🖋️ OCR Accuracy	Tesseract.js may misread messy handwriting or poor lighting.
🌐 External Dependency	Relies on Groq API — recommendations may fail if the API is down.

💡 Future Improvements
✨ NLP-based Parsing:
Handle conversational inputs like “I’m 42 and I smoke occasionally.”

🔐 User Authentication:
Add JWT-based login and MongoDB to save user profiles.

🐳 Containerization:
Use Docker for deployment to AWS / Render / GCP.

🧩 Offline Fallback:
Add a rule-based fallback recommender if Groq API fails.

🫶 Acknowledgements
🧠 Tesseract.js — OCR Engine

🚀 Groq API — Fast LLM Inference

💚 Express.js — Backend Framework

🧾 License
This project is released under the MIT License.
You’re free to use, modify, and share it. 💪

<h3 align="center">⭐ If you found this helpful, give it a star on GitHub! 🌟</h3> <p align="center"> <img src="https://img.shields.io/github/stars/your-github-username/health-profiler?style=social" /> </p> 