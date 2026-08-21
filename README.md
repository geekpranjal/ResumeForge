# ResumeForge 🚀

ResumeForge is an AI-powered career assistant designed to help candidates perfectly tailor themselves to job descriptions. It uses Google's Gemini AI to analyze your resume against a target job description and automatically generates a personalized interview strategy and a customized, ATS-friendly PDF resume.

## ✨ Features

- **AI Interview Strategy**: Generates a targeted preparation plan in seconds, including:
  - Match Score (0-100)
  - 3 Highly Relevant Technical Questions (with intentions and model answers)
  - 2 Behavioral Questions (with intentions and model answers)
  - Identified Skill Gaps and Severities
  - A 3-Day Actionable Preparation Roadmap
- **AI PDF Resume Generator**: Uses Gemini AI and Puppeteer to rewrite and format your resume specifically for the job description you provide, outputting a professional, ATS-friendly PDF.
- **User Authentication**: Secure login and registration system to save and track your past generated reports.

## 🛠️ Tech Stack

- **Frontend**: React.js, Vite, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB & Mongoose
- **AI Integration**: Google Gemini API (`@google/genai`)
- **PDF Generation**: Puppeteer
- **File Parsing**: `pdf-parse`, `mammoth` (for DOCX support)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB connection string
- Google Gemini API Key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/geekpranjal/ResumeForge.git
   cd ResumeForge
   ```

2. **Setup Backend**
   ```bash
   cd Backend
   npm install
   ```
   Create a `.env` file in the `Backend` directory:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   GEMINI_API_KEY=your_google_gemini_api_key
   GEMINI_MODEL=gemini-2.5-flash
   ```

3. **Setup Frontend**
   ```bash
   cd ../Frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd Backend
   npm run dev
   ```

2. **Start the Frontend Server**
   ```bash
   cd Frontend
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`.

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.
