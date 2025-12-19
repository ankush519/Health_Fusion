import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ChatAssistant from './pages/ChatAssistant';
import HealthAssessment from './pages/HealthAssessment';
import DoctorConsultation from './pages/DoctorConsultation';
import ReportAnalysis from './pages/ReportAnalysis';

function App() {
    return (
        <Router>
            <div className="min-h-screen">
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/chat" element={<ChatAssistant />} />
                    <Route path="/assessment" element={<HealthAssessment />} />
                    <Route path="/doctor" element={<DoctorConsultation />} />
                    <Route path="/reports" element={<ReportAnalysis />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
