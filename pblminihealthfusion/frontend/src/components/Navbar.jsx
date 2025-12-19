import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, MessageSquare, Activity, FileText, Stethoscope } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Home', icon: Heart },
        { path: '/chat', label: 'AI Assistant', icon: MessageSquare },
        { path: '/assessment', label: 'Health Assessment', icon: Activity },
        { path: '/doctor', label: 'Doctor Consultation', icon: Stethoscope },
        { path: '/reports', label: 'Report Analysis', icon: FileText },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 glass-card mx-4 mt-4 px-6 py-4"
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link to="/" className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                        <Heart className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-2xl font-display font-bold gradient-text">
                        HealthFusion
                    </span>
                </Link>

                <div className="hidden md:flex items-center space-x-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className="relative px-4 py-2 rounded-lg transition-all duration-300"
                            >
                                <div className={`flex items-center space-x-2 ${isActive ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'
                                    }`}>
                                    <Icon className="w-4 h-4" />
                                    <span className="font-medium">{item.label}</span>
                                </div>
                                {isActive && (
                                    <motion.div
                                        layoutId="navbar-indicator"
                                        className="absolute inset-0 bg-blue-100 dark:bg-blue-900/30 rounded-lg -z-10"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </div>

                <button className="btn-primary">
                    Get Started
                </button>
            </div>
        </motion.nav>
    );
};

export default Navbar;
