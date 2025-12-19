import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';
import ChatMessage from '../components/ChatMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { chatAPI } from '../services/api';

const ChatAssistant = () => {
    const [messages, setMessages] = useState([
        {
            text: "Hello! I'm your HealthFusion AI assistant. I can help you with health information, answer your medical questions, and guide you through your wellness journey. How can I assist you today?",
            isUser: false,
            timestamp: new Date().toISOString(),
        },
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [sessionId, setSessionId] = useState(null);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!inputMessage.trim() || isLoading) return;

        const userMessage = {
            text: inputMessage,
            isUser: true,
            timestamp: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInputMessage('');
        setIsLoading(true);

        try {
            const response = await chatAPI.sendMessage(inputMessage, sessionId, true);

            if (!sessionId) {
                setSessionId(response.session_id);
            }

            const aiMessage = {
                text: response.response,
                isUser: false,
                timestamp: new Date().toISOString(),
            };

            setMessages((prev) => [...prev, aiMessage]);
        } catch (error) {
            console.error('Chat error:', error);
            const errorMessage = {
                text: "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
                isUser: false,
                timestamp: new Date().toISOString(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-8 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-8"
                >
                    <div className="inline-flex items-center space-x-2 glass-card px-6 py-3 mb-4">
                        <Sparkles className="w-5 h-5 text-blue-600" />
                        <span className="font-semibold gradient-text">AI Health Assistant</span>
                    </div>
                    <h1 className="text-4xl font-display font-bold mb-2">
                        Chat with Your AI Doctor
                    </h1>
                    <p className="text-slate-600">
                        Ask me anything about your health and wellness
                    </p>
                </motion.div>

                {/* Chat Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card p-6 mb-4"
                    style={{ height: 'calc(100vh - 400px)', minHeight: '500px' }}
                >
                    <div className="h-full flex flex-col">
                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
                            {messages.map((msg, index) => (
                                <ChatMessage
                                    key={index}
                                    message={msg.text}
                                    isUser={msg.isUser}
                                    timestamp={msg.timestamp}
                                />
                            ))}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="glass px-6 py-4 rounded-2xl">
                                        <LoadingSpinner size="sm" text="" />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Form */}
                        <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                            <input
                                type="text"
                                value={inputMessage}
                                onChange={(e) => setInputMessage(e.target.value)}
                                placeholder="Type your health question..."
                                className="input-field flex-1"
                                disabled={isLoading}
                            />
                            <motion.button
                                type="submit"
                                disabled={isLoading || !inputMessage.trim()}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="btn-primary px-6 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Send className="w-5 h-5" />
                            </motion.button>
                        </form>
                    </div>
                </motion.div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                        'Common cold symptoms',
                        'Healthy diet tips',
                        'Exercise recommendations',
                        'Stress management',
                    ].map((suggestion, index) => (
                        <motion.button
                            key={index}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setInputMessage(suggestion)}
                            className="glass px-4 py-2 rounded-lg text-sm text-slate-600 hover:text-blue-600 transition-colors"
                        >
                            {suggestion}
                        </motion.button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ChatAssistant;
