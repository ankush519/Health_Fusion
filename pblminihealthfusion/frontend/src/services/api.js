import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Chat API
export const chatAPI = {
    sendMessage: async (message, sessionId = null, useAgent = true) => {
        const response = await api.post('/api/chat/', {
            message,
            session_id: sessionId,
            use_agent: useAgent,
        });
        return response.data;
    },

    getChatHistory: async (sessionId) => {
        const response = await api.get(`/api/chat/history/${sessionId}`);
        return response.data;
    },
};

// Health Assessment API
export const healthAssessmentAPI = {
    createHealthPlan: async (assessmentData) => {
        const response = await api.post('/api/health-assessment/', assessmentData);
        return response.data;
    },
};

// Doctor Consultation API
export const doctorAPI = {
    getSpecialties: async () => {
        const response = await api.get('/api/doctor/specialties');
        return response.data;
    },

    bookAppointment: async (specialty, preferredDate = null) => {
        const response = await api.post('/api/doctor/book-appointment', {
            specialty,
            preferred_date: preferredDate,
        });
        return response.data;
    },

    consultDoctor: async (appointmentId, message, isVoice = false) => {
        const response = await api.post('/api/doctor/consult', {
            appointment_id: appointmentId,
            message,
            is_voice: isVoice,
        });
        return response.data;
    },

    getAppointment: async (appointmentId) => {
        const response = await api.get(`/api/doctor/appointment/${appointmentId}`);
        return response.data;
    },

    endConsultation: async (appointmentId) => {
        const response = await api.post(`/api/doctor/end-consultation/${appointmentId}`);
        return response.data;
    },
};

// PDF Analysis API
export const reportAPI = {
    uploadReport: async (file) => {
        const formData = new FormData();
        formData.append('file', file);

        const response = await api.post('/api/reports/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    getReport: async (reportId) => {
        const response = await api.get(`/api/reports/${reportId}`);
        return response.data;
    },

    listReports: async () => {
        const response = await api.get('/api/reports/');
        return response.data;
    },
};

export default api;
