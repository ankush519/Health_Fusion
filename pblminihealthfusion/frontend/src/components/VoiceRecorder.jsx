import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mic, MicOff, Radio } from 'lucide-react';
import voiceService from '../services/voiceService';

const VoiceRecorder = ({ onTranscript, onEnd }) => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [interimTranscript, setInterimTranscript] = useState('');

    useEffect(() => {
        voiceService.setOnResult((text, isFinal) => {
            if (isFinal) {
                setTranscript(prev => prev + ' ' + text);
                setInterimTranscript('');
                if (onTranscript) {
                    onTranscript(text, true);
                }
            } else {
                setInterimTranscript(text);
                if (onTranscript) {
                    onTranscript(text, false);
                }
            }
        });

        voiceService.setOnError((error) => {
            console.error('Voice error:', error);
            setIsListening(false);
        });

        voiceService.setOnEnd(() => {
            setIsListening(false);
            if (onEnd) {
                onEnd(transcript);
            }
        });
    }, [onTranscript, onEnd, transcript]);

    const toggleListening = () => {
        if (isListening) {
            voiceService.stop();
            setIsListening(false);
        } else {
            const started = voiceService.start();
            if (started) {
                setIsListening(true);
                setTranscript('');
                setInterimTranscript('');
            } else {
                alert('Speech recognition is not supported in your browser. Please use Chrome or Edge.');
            }
        }
    };

    return (
        <div className="flex flex-col items-center space-y-4">
            <motion.button
                onClick={toggleListening}
                className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ${isListening
                        ? 'bg-gradient-to-br from-red-500 to-pink-500 shadow-2xl shadow-red-500/50'
                        : 'bg-gradient-to-br from-blue-500 to-purple-500 shadow-xl shadow-blue-500/50'
                    }`}
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.05 }}
            >
                {isListening ? (
                    <>
                        <MicOff className="w-8 h-8 text-white" />
                        <motion.div
                            className="absolute inset-0 rounded-full border-4 border-red-300"
                            animate={{ scale: [1, 1.3, 1], opacity: [1, 0, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                    </>
                ) : (
                    <Mic className="w-8 h-8 text-white" />
                )}
            </motion.button>

            {isListening && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-2 text-red-500"
                >
                    <Radio className="w-4 h-4 animate-pulse" />
                    <span className="text-sm font-medium">Listening...</span>
                </motion.div>
            )}

            {(transcript || interimTranscript) && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="glass-card p-4 max-w-md"
                >
                    <p className="text-sm text-slate-700">
                        {transcript}
                        <span className="text-slate-400 italic">{interimTranscript}</span>
                    </p>
                </motion.div>
            )}
        </div>
    );
};

export default VoiceRecorder;
