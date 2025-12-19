import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import { reportAPI } from '../services/api';

const ReportAnalysis = () => {
    const [isUploading, setIsUploading] = useState(false);
    const [analysis, setAnalysis] = useState(null);
    const [error, setError] = useState(null);

    const onDrop = useCallback(async (acceptedFiles) => {
        const file = acceptedFiles[0];
        if (!file) return;

        if (!file.name.endsWith('.pdf')) {
            setError('Please upload a PDF file');
            return;
        }

        setIsUploading(true);
        setError(null);

        try {
            const result = await reportAPI.uploadReport(file);
            setAnalysis(result);
        } catch (err) {
            console.error('Upload error:', err);
            setError('Failed to analyze report. Please try again.');
        } finally {
            setIsUploading(false);
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/pdf': ['.pdf'],
        },
        maxFiles: 1,
    });

    const resetAnalysis = () => {
        setAnalysis(null);
        setError(null);
    };

    if (isUploading) {
        return (
            <div className="min-h-screen pt-24 flex items-center justify-center">
                <LoadingSpinner size="lg" text="Analyzing your medical report..." />
            </div>
        );
    }

    if (analysis) {
        return (
            <div className="min-h-screen pt-24 pb-16 px-4">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <div className="inline-flex items-center space-x-2 glass-card px-6 py-3 mb-4">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <span className="font-semibold text-green-600">Analysis Complete</span>
                        </div>
                        <h1 className="text-4xl font-display font-bold mb-2">
                            Report Analysis
                        </h1>
                        <p className="text-slate-600">{analysis.filename}</p>
                    </motion.div>

                    {/* Summary */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card p-8 mb-6"
                    >
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                                <FileText className="w-6 h-6 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold">Summary</h2>
                        </div>
                        <p className="text-slate-700 leading-relaxed">{analysis.summary}</p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                        {/* Key Findings */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="glass-card p-8"
                        >
                            <h2 className="text-2xl font-bold mb-6 gradient-text">🔍 Key Findings</h2>
                            {analysis.key_findings && analysis.key_findings.length > 0 ? (
                                <ul className="space-y-3">
                                    {analysis.key_findings.map((finding, idx) => (
                                        <li key={idx} className="flex items-start space-x-3">
                                            <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                            <span className="text-slate-700">{finding}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-slate-600">No specific findings highlighted</p>
                            )}
                        </motion.div>

                        {/* Concerns */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="glass-card p-8"
                        >
                            <h2 className="text-2xl font-bold mb-6 gradient-text">⚠️ Concerns</h2>
                            {analysis.concerns && analysis.concerns.length > 0 ? (
                                <ul className="space-y-3">
                                    {analysis.concerns.map((concern, idx) => (
                                        <li key={idx} className="flex items-start space-x-3">
                                            <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                                            <span className="text-slate-700">{concern}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-slate-600">No major concerns identified</p>
                            )}
                        </motion.div>
                    </div>

                    {/* Recommendations */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass-card p-8 mb-8"
                    >
                        <h2 className="text-2xl font-bold mb-6 gradient-text">💡 Recommendations</h2>
                        {analysis.recommendations && analysis.recommendations.length > 0 ? (
                            <ul className="space-y-3">
                                {analysis.recommendations.map((rec, idx) => (
                                    <li key={idx} className="flex items-start space-x-3">
                                        <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700">{rec}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-slate-600">No specific recommendations at this time</p>
                        )}
                    </motion.div>

                    <div className="text-center">
                        <button onClick={resetAnalysis} className="btn-primary">
                            Analyze Another Report
                        </button>
                    </div>

                    <div className="mt-8 p-4 glass rounded-xl">
                        <p className="text-sm text-slate-600 text-center">
                            <AlertCircle className="w-4 h-4 inline mr-2" />
                            This analysis is AI-generated and should not replace professional medical advice.
                            Please consult with a healthcare provider for proper diagnosis and treatment.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-16 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center space-x-2 glass-card px-6 py-3 mb-4">
                        <FileText className="w-5 h-5 text-blue-600" />
                        <span className="font-semibold gradient-text">Report Analysis</span>
                    </div>
                    <h1 className="text-4xl font-display font-bold mb-2">
                        Medical Report Analysis
                    </h1>
                    <p className="text-slate-600">
                        Upload your medical report PDF for instant AI-powered analysis
                    </p>
                </motion.div>

                {/* Upload Area */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    {...getRootProps()}
                    className={`glass-card p-12 cursor-pointer transition-all duration-300 ${isDragActive ? 'ring-4 ring-blue-600 bg-blue-50' : ''
                        }`}
                >
                    <input {...getInputProps()} />
                    <div className="text-center">
                        <motion.div
                            animate={{ y: isDragActive ? -10 : 0 }}
                            className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-2xl"
                        >
                            <Upload className="w-12 h-12 text-white" />
                        </motion.div>

                        <h3 className="text-2xl font-bold mb-2">
                            {isDragActive ? 'Drop your file here' : 'Upload Medical Report'}
                        </h3>
                        <p className="text-slate-600 mb-6">
                            Drag and drop your PDF file here, or click to browse
                        </p>

                        <div className="inline-block glass px-6 py-3 rounded-xl">
                            <p className="text-sm text-slate-600">
                                <FileText className="w-4 h-4 inline mr-2" />
                                Supported format: PDF
                            </p>
                        </div>
                    </div>
                </motion.div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center space-x-3"
                    >
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                        <p className="text-red-700">{error}</p>
                    </motion.div>
                )}

                {/* Features */}
                <div className="grid md:grid-cols-3 gap-6 mt-12">
                    {[
                        { icon: '🔍', title: 'Detailed Analysis', desc: 'Comprehensive breakdown of your report' },
                        { icon: '⚡', title: 'Instant Results', desc: 'Get analysis in seconds' },
                        { icon: '🔒', title: 'Secure & Private', desc: 'Your data is encrypted and safe' },
                    ].map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + idx * 0.1 }}
                            className="glass p-6 rounded-xl text-center"
                        >
                            <div className="text-4xl mb-3">{feature.icon}</div>
                            <h3 className="font-bold mb-2">{feature.title}</h3>
                            <p className="text-sm text-slate-600">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ReportAnalysis;
