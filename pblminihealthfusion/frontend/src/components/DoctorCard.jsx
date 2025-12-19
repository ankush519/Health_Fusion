import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const DoctorCard = ({ specialty, onClick }) => {
    const getGradient = (id) => {
        const gradients = {
            general: 'from-blue-500 to-cyan-500',
            cardiology: 'from-red-500 to-pink-500',
            dermatology: 'from-green-500 to-emerald-500',
            orthopedics: 'from-orange-500 to-amber-500',
            pediatrics: 'from-purple-500 to-pink-500',
            psychiatry: 'from-indigo-500 to-purple-500',
            nutrition: 'from-lime-500 to-green-500',
            gynecology: 'from-rose-500 to-pink-500',
        };
        return gradients[id] || 'from-blue-500 to-purple-500';
    };

    return (
        <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className="glass-card p-6 cursor-pointer group"
        >
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${getGradient(specialty.id)} mb-4 flex items-center justify-center transform group-hover:rotate-6 transition-transform duration-300`}>
                <span className="text-3xl">🏥</span>
            </div>

            <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition-all duration-300">
                {specialty.name}
            </h3>

            <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                {specialty.description}
            </p>

            <div className="flex items-center text-blue-600 font-medium group-hover:translate-x-2 transition-transform duration-300">
                <span className="text-sm">Book Consultation</span>
                <ArrowRight className="w-4 h-4 ml-2" />
            </div>
        </motion.div>
    );
};

export default DoctorCard;
