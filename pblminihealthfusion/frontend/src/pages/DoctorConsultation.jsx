import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Video, Phone, Sparkles } from 'lucide-react';
import DoctorCard from '../components/DoctorCard';
import VoiceRecorder from '../components/VoiceRecorder';
import ChatMessage from '../components/ChatMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { doctorAPI } from '../services/api';

const DoctorConsultation = () => {
    const [specialties, setSpecialties] = useState([]);
    const [selectedSpecialty, setSelectedSpecialty] = useState(null);
    const [appointmentId, setAppointmentId] = useState(null);
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isInConsultation, setIsInConsultation] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        loadSpecialties();
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const loadSpecialties = async () => {
        try {
            const data = await doctorAPI.getSpecialties();
            setSpecialties(data);
        } catch (error) {
            console.error('Error loading specialties:', error);
        }
    };

    const handleSpecialtySelect = async (specialty) => {
        setSelectedSpecialty(specialty);
        setIsLoading(true);

        try {
            const appointment = await doctorAPI.bookAppointment(specialty.id);
            setAppointmentId(appointment.appointment_id);
            setIsInConsultation(true);

            const welcomeMessage = {
                text: `Hello! I'm your virtual ${specialty.name}. I'm here to help you with ${specialty.description.toLowerCase()}. Please describe your symptoms or concerns, and feel free to use voice input for a more natural consultation experience.`,
                isUser: false,
                timestamp: new Date().toISOString(),
            };
            setMessages([welcomeMessage]);
        } catch (error) {
            console.error('Error booking appointment:', error);
            alert('Failed to book appointment. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleVoiceTranscript = async (transcript, isFinal) => {
        if (isFinal && transcript.trim()) {
            await sendMessage(transcript, true);
        }
    };

    const sendMessage = async (messageText, isVoice = false) => {
        const userMessage = {
            text: messageText,
            isUser: true,
            timestamp: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setIsLoading(true);

        try {
            const response = await doctorAPI.consultDoctor(appointmentId, messageText, isVoice);

            const doctorMessage = {
                text: response.response,
                isUser: false,
                timestamp: new Date().toISOString(),
            };

            setMessages((prev) => [...prev, doctorMessage]);
        } catch (error) {
            console.error('Consultation error:', error);
            const errorMessage = {
                text: "I apologize, but I'm having trouble connecting right now. Please try again.",
                isUser: false,
                timestamp: new Date().toISOString(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleEndConsultation = async () => {
        try {
            await doctorAPI.endConsultation(appointmentId);
            setIsInConsultation(false);
            setSelectedSpecialty(null);
            setAppointmentId(null);
            setMessages([]);
        } catch (error) {
            console.error('Error ending consultation:', error);
        }
    };

    if (isLoading && !isInConsultation) {
        return (
            <div className="min-h-screen pt-24 flex items-center justify-center">
                <LoadingSpinner size="lg" text="Connecting you with the doctor..." />
            </div>
        );
    }

    if (isInConsultation) {
        return (
            <div className="min-h-screen pt-24 pb-8 px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Video Call Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card p-6 mb-6"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                                    <Video className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold">Dr. HealthFusion AI</h2>
                                    <p className="text-slate-600">{selectedSpecialty?.name}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className="flex items-center space-x-2 glass px-4 py-2 rounded-full">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                    <span className="text-sm font-medium">In Consultation</span>
                                </div>
                                <button
                                    onClick={handleEndConsultation}
                                    className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-semibold transition-colors"
                                >
                                    <Phone className="w-4 h-4 inline mr-2" />
                                    End Call
                                </button>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Video Area (Simulated) */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="md:col-span-2 glass-card p-8 relative overflow-hidden"
                            style={{ minHeight: '500px' }}
                        >
                            {/* Simulated Doctor Video */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-2xl">
                                        <Sparkles className="w-16 h-16 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2">Virtual Consultation</h3>
                                    <p className="text-slate-600">Use voice or text to communicate</p>
                                </div>
                            </div>

                            {/* Voice Recorder */}
                            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
                                <VoiceRecorder
                                    onTranscript={handleVoiceTranscript}
                                    onEnd={(transcript) => {
                                        if (transcript.trim()) {
                                            sendMessage(transcript, true);
                                        }
                                    }}
                                />
                            </div>
                        </motion.div>

                        {/* Chat Transcript */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="glass-card p-6"
                            style={{ height: '500px' }}
                        >
                            <h3 className="text-lg font-bold mb-4">Consultation Transcript</h3>
                            <div className="h-full overflow-y-auto space-y-4 pr-2">
                                {messages.map((msg, index) => (
                                    <div key={index} className="text-sm">
                                        <ChatMessage
                                            message={msg.text}
                                            isUser={msg.isUser}
                                            timestamp={msg.timestamp}
                                        />
                                    </div>
                                ))}
                                {isLoading && (
                                    <div className="flex justify-start">
                                        <div className="glass px-4 py-2 rounded-xl">
                                            <LoadingSpinner size="sm" text="" />
                                        </div>
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-16 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center space-x-2 glass-card px-6 py-3 mb-4">
                        <Video className="w-5 h-5 text-green-600" />
                        <span className="font-semibold gradient-text">Virtual Consultation</span>
                    </div>
                    <h1 className="text-4xl font-display font-bold mb-2">
                        Consult with AI Doctors
                    </h1>
                    <p className="text-slate-600">
                        Select a specialty and start your voice-enabled consultation
                    </p>
                </motion.div>

                {/* Specialties Grid */}
                <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {specialties.map((specialty, index) => (
                        <motion.div
                            key={specialty.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <DoctorCard
                                specialty={specialty}
                                onClick={() => handleSpecialtySelect(specialty)}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DoctorConsultation;
