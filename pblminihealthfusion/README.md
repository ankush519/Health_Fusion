# HealthFusion - AI Health Platform

An advanced AI-powered health platform featuring agentic AI chat assistance, personalized health recommendations, virtual doctor consultations with voice interaction, and intelligent medical report analysis.

## 🌟 Features

- **AI Health Assistant**: Agentic AI powered by LangGraph and Google Gemini for intelligent health guidance
- **Personalized Health Plans**: Custom diet and workout plans based on comprehensive health assessment
- **Virtual Doctor Consultations**: Voice-enabled consultations with AI doctors across multiple specialties
- **Medical Report Analysis**: Upload PDF reports for instant AI-powered analysis and insights

## 🏗️ Tech Stack

### Backend
- **Framework**: FastAPI
- **AI/ML**: Google Gemini API, LangGraph, LangChain
- **Database**: SQLAlchemy with SQLite
- **PDF Processing**: PyPDF2, pdfplumber

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Voice**: Web Speech API

## 📦 Installation

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
```

3. Activate virtual environment:
```bash
# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Set up environment variables:
```bash
# Copy .env.example to .env
copy .env.example .env

# Edit .env and add your Gemini API key (already configured)
```

6. Run the backend server:
```bash
python main.py
```

The backend will be available at `http://localhost:8000`
API documentation at `http://localhost:8000/docs`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 🚀 Usage

1. **Start Backend**: Run `python main.py` in the backend directory
2. **Start Frontend**: Run `npm run dev` in the frontend directory
3. **Open Browser**: Navigate to `http://localhost:5173`

## 📱 Features Guide

### AI Chat Assistant
- Navigate to "AI Assistant" from the navbar
- Ask health-related questions
- Get intelligent responses powered by LangGraph agentic AI

### Health Assessment
- Navigate to "Health Assessment"
- Complete the multi-step questionnaire
- Receive personalized diet and workout plans

### Virtual Doctor Consultation
- Navigate to "Doctor Consultation"
- Select a medical specialty
- Use voice or text to communicate with AI doctor
- Get professional medical guidance

### Medical Report Analysis
- Navigate to "Report Analysis"
- Upload a PDF medical report
- Get instant AI-powered analysis with key findings and recommendations

## 🔒 Security

- API keys are stored in environment variables
- Never commit `.env` file to version control
- All data is processed securely

## 🎨 Design

The frontend features a futuristic, Apple-inspired design with:
- Glassmorphism effects
- Smooth animations and transitions
- Gradient accents
- Responsive layout
- Modern typography (Inter & Outfit fonts)

## 📝 API Endpoints

### Chat
- `POST /api/chat/` - Send message to AI assistant
- `GET /api/chat/history/{session_id}` - Get chat history

### Health Assessment
- `POST /api/health-assessment/` - Create personalized health plan

### Doctor Consultation
- `GET /api/doctor/specialties` - List available specialties
- `POST /api/doctor/book-appointment` - Book appointment
- `POST /api/doctor/consult` - Send consultation message
- `GET /api/doctor/appointment/{id}` - Get appointment details
- `POST /api/doctor/end-consultation/{id}` - End consultation

### Report Analysis
- `POST /api/reports/upload` - Upload and analyze PDF report
- `GET /api/reports/{id}` - Get report analysis
- `GET /api/reports/` - List all reports

## 🤝 Contributing

This is a project for educational purposes. Feel free to fork and modify as needed.

## 📄 License

MIT License

## 🙏 Acknowledgments

- Google Gemini API for AI capabilities
- LangGraph for agentic AI framework
- FastAPI for backend framework
- React and Vite for frontend framework
