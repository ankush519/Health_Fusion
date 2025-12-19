import React from 'react';
import { motion } from 'framer-motion';
import { Bot, User } from 'lucide-react';

const ChatMessage = ({ message, isUser, timestamp }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
        >
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${isUser
                    ? 'bg-gradient-to-br from-purple-500 to-pink-500'
                    : 'bg-gradient-to-br from-blue-500 to-cyan-500'
                }`}>
                {isUser ? (
                    <User className="w-5 h-5 text-white" />
                ) : (
                    <Bot className="w-5 h-5 text-white" />
                )}
            </div>

            <div className={`flex-1 max-w-2xl ${isUser ? 'flex flex-col items-end' : ''}`}>
                <div className={`px-4 py-3 rounded-2xl ${isUser
                        ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white'
                        : 'glass'
                    }`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{message}</p>
                </div>
                {timestamp && (
                    <span className="text-xs text-slate-400 mt-1 px-2">
                        {new Date(timestamp).toLocaleTimeString()}
                    </span>
                )}
            </div>
        </motion.div>
    );
};

export default ChatMessage;
