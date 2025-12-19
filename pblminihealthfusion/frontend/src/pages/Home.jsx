import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MessageSquare, Activity, Stethoscope, FileText, Sparkles, Shield, Zap } from 'lucide-react';

const Home = () => {
    const features = [
        {
            icon: MessageSquare,
            title: 'AI Health Assistant',
            description: 'Get instant answers to your health questions with our advanced AI assistant powered by cutting-edge technology.',
            link: '/chat',
            gradient: 'from-blue-500 to-cyan-500',
        },
        {
            icon: Activity,
            title: 'Personalized Health Plans',
            description: 'Receive customized diet and workout plans tailored to your unique health goals and lifestyle.',
            link: '/assessment',
            gradient: 'from-purple-500 to-pink-500',
        },
        {
            icon: Stethoscope,
            title: 'Virtual Doctor Consultation',
            description: 'Connect with AI-powered virtual doctors through voice-enabled consultations anytime, anywhere.',
            link: '/doctor',
            gradient: 'from-green-500 to-emerald-500',
        },
        {
            icon: FileText,
            title: 'Medical Report Analysis',
            description: 'Upload your medical reports and get instant AI-powered analysis with key insights and recommendations.',
            link: '/reports',
            gradient: 'from-orange-500 to-red-500',
        },
    ];

    const benefits = [
        { icon: Sparkles, title: '24/7 Availability', description: 'Access health guidance anytime' },
        { icon: Shield, title: 'Privacy First', description: 'Your data is secure and confidential' },
        { icon: Zap, title: 'Instant Results', description: 'Get answers in seconds, not days' },
    ];

    return (
        <div className="min-h-screen pt-24 pb-16">
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-4 mb-32">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                    <motion.div
                        className="inline-block mb-6"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-500/50">
                            <Sparkles className="w-10 h-10 text-white" />
                        </div>
                    </motion.div>

                    <h1 className="text-6xl md:text-7xl font-display font-bold mb-6">
                        Welcome to{' '}
                        <span className="gradient-text">HealthFusion</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                        Your AI-powered health companion. Get personalized health insights, virtual consultations,
                        and intelligent medical report analysis—all in one futuristic platform.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                        <Link to="/chat" className="btn-primary text-lg px-8 py-4">
                            Start Chat Assistant
                        </Link>
                        <Link to="/assessment" className="btn-secondary text-lg px-8 py-4">
                            Take Health Assessment
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* Features Grid */}
            <section className="max-w-7xl mx-auto px-4 mb-32">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-display font-bold text-center mb-16"
                >
                    Powerful Features
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.02, y: -5 }}
                                className="glass-card p-8 group cursor-pointer"
                            >
                                <Link to={feature.link}>
                                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} mb-6 flex items-center justify-center transform group-hover:rotate-6 transition-transform duration-300`}>
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>

                                    <h3 className="text-2xl font-bold mb-3 group-hover:gradient-text transition-all duration-300">
                                        {feature.title}
                                    </h3>

                                    <p className="text-slate-600 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* Benefits Section */}
            <section className="max-w-7xl mx-auto px-4">
                <div className="glass-card p-12 mesh-bg">
                    <h2 className="text-4xl font-display font-bold text-white text-center mb-12">
                        Why Choose HealthFusion?
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="text-center text-white"
                                >
                                    <div className="w-16 h-16 mx-auto mb-4 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center">
                                        <Icon className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                                    <p className="text-white/80">{benefit.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
