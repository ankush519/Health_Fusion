import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Check, Sparkles } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import { healthAssessmentAPI } from '../services/api';

const HealthAssessment = () => {
    const [step, setStep] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [healthPlan, setHealthPlan] = useState(null);
    const [formData, setFormData] = useState({
        age: '',
        gender: '',
        weight: '',
        height: '',
        activity_level: 'moderate',
        health_goals: [],
        dietary_preferences: 'none',
        medical_conditions: [],
        current_fitness_level: 'beginner',
    });

    const steps = [
        { title: 'Basic Info', fields: ['age', 'gender', 'weight', 'height'] },
        { title: 'Lifestyle', fields: ['activity_level', 'current_fitness_level'] },
        { title: 'Goals & Preferences', fields: ['health_goals', 'dietary_preferences', 'medical_conditions'] },
    ];

    const healthGoalsOptions = [
        'weight_loss',
        'muscle_gain',
        'general_fitness',
        'improve_endurance',
        'flexibility',
        'stress_reduction',
    ];

    const activityLevels = [
        { value: 'sedentary', label: 'Sedentary (Little to no exercise)' },
        { value: 'light', label: 'Light (1-2 days/week)' },
        { value: 'moderate', label: 'Moderate (3-5 days/week)' },
        { value: 'active', label: 'Active (6-7 days/week)' },
        { value: 'very_active', label: 'Very Active (Athlete level)' },
    ];

    const handleInputChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const toggleArrayField = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: prev[field].includes(value)
                ? prev[field].filter((item) => item !== value)
                : [...prev[field], value],
        }));
    };

    const handleNext = () => {
        if (step < steps.length - 1) {
            setStep(step + 1);
        } else {
            handleSubmit();
        }
    };

    const handleBack = () => {
        if (step > 0) {
            setStep(step - 1);
        }
    };

    const handleSubmit = async () => {
        setIsLoading(true);
        try {
            const response = await healthAssessmentAPI.createHealthPlan({
                ...formData,
                age: parseInt(formData.age),
                weight: parseFloat(formData.weight),
                height: parseFloat(formData.height),
            });
            setHealthPlan(response);
        } catch (error) {
            console.error('Error creating health plan:', error);
            alert('Failed to create health plan. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen pt-24 flex items-center justify-center">
                <LoadingSpinner size="lg" text="Creating your personalized health plan..." />
            </div>
        );
    }

    if (healthPlan) {
        return (
            <div className="min-h-screen pt-24 pb-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <div className="inline-flex items-center space-x-2 glass-card px-6 py-3 mb-4">
                            <Check className="w-5 h-5 text-green-600" />
                            <span className="font-semibold text-green-600">Plan Created!</span>
                        </div>
                        <h1 className="text-4xl font-display font-bold mb-2">
                            Your Personalized Health Plan
                        </h1>
                        <p className="text-slate-600">
                            {healthPlan.estimated_timeline} to see results
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                        {/* Diet Plan */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="glass-card p-8"
                        >
                            <h2 className="text-2xl font-bold mb-6 gradient-text">🥗 Diet Plan</h2>

                            <div className="space-y-4">
                                <div className="glass p-4 rounded-xl">
                                    <h3 className="font-semibold mb-2">Daily Calories</h3>
                                    <p className="text-2xl font-bold text-blue-600">
                                        {healthPlan.diet_plan.daily_calories} kcal
                                    </p>
                                </div>

                                <div className="glass p-4 rounded-xl">
                                    <h3 className="font-semibold mb-2">Macros</h3>
                                    <div className="grid grid-cols-3 gap-2 text-center">
                                        <div>
                                            <p className="text-sm text-slate-600">Protein</p>
                                            <p className="font-bold">{healthPlan.diet_plan.macros.protein}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-600">Carbs</p>
                                            <p className="font-bold">{healthPlan.diet_plan.macros.carbs}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-600">Fats</p>
                                            <p className="font-bold">{healthPlan.diet_plan.macros.fats}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="glass p-4 rounded-xl">
                                    <h3 className="font-semibold mb-3">Meal Plan</h3>
                                    {Object.entries(healthPlan.diet_plan.meal_plan).map(([meal, options]) => (
                                        <div key={meal} className="mb-3">
                                            <p className="text-sm font-semibold text-blue-600 capitalize mb-1">{meal}</p>
                                            <ul className="text-sm text-slate-600 space-y-1">
                                                {options.map((option, idx) => (
                                                    <li key={idx}>• {option}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Workout Plan */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="glass-card p-8"
                        >
                            <h2 className="text-2xl font-bold mb-6 gradient-text">💪 Workout Plan</h2>

                            <div className="space-y-4">
                                <div className="glass p-4 rounded-xl">
                                    <h3 className="font-semibold mb-2">Schedule</h3>
                                    <p className="text-slate-600">
                                        {healthPlan.workout_plan.frequency} • {healthPlan.workout_plan.duration}
                                    </p>
                                </div>

                                <div className="glass p-4 rounded-xl">
                                    <h3 className="font-semibold mb-3">Weekly Schedule</h3>
                                    <div className="space-y-2">
                                        {Object.entries(healthPlan.workout_plan.weekly_schedule).map(([day, workout]) => (
                                            <div key={day} className="flex items-center justify-between p-2 bg-white/50 rounded-lg">
                                                <span className="font-medium capitalize">{day}</span>
                                                <span className={`text-sm px-3 py-1 rounded-full ${workout.type === 'rest'
                                                        ? 'bg-slate-200 text-slate-600'
                                                        : workout.type === 'cardio'
                                                            ? 'bg-blue-100 text-blue-600'
                                                            : 'bg-purple-100 text-purple-600'
                                                    }`}>
                                                    {workout.type}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Recommendations */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-card p-8"
                    >
                        <h2 className="text-2xl font-bold mb-6 gradient-text">💡 Recommendations</h2>
                        <ul className="grid md:grid-cols-2 gap-4">
                            {healthPlan.recommendations.map((rec, idx) => (
                                <li key={idx} className="flex items-start space-x-3">
                                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                    <span className="text-slate-700">{rec}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <div className="text-center mt-8">
                        <button
                            onClick={() => {
                                setHealthPlan(null);
                                setStep(0);
                                setFormData({
                                    age: '',
                                    gender: '',
                                    weight: '',
                                    height: '',
                                    activity_level: 'moderate',
                                    health_goals: [],
                                    dietary_preferences: 'none',
                                    medical_conditions: [],
                                    current_fitness_level: 'beginner',
                                });
                            }}
                            className="btn-secondary"
                        >
                            Create New Plan
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-16 px-4">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center space-x-2 glass-card px-6 py-3 mb-4">
                        <Sparkles className="w-5 h-5 text-purple-600" />
                        <span className="font-semibold gradient-text">Health Assessment</span>
                    </div>
                    <h1 className="text-4xl font-display font-bold mb-2">
                        Get Your Personalized Plan
                    </h1>
                    <p className="text-slate-600">
                        Answer a few questions to receive a customized diet and workout plan
                    </p>
                </motion.div>

                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-2">
                        {steps.map((s, idx) => (
                            <div key={idx} className="flex items-center flex-1">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${idx <= step ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white' : 'glass text-slate-400'
                                    }`}>
                                    {idx < step ? <Check className="w-5 h-5" /> : idx + 1}
                                </div>
                                {idx < steps.length - 1 && (
                                    <div className={`flex-1 h-1 mx-2 rounded-full ${idx < step ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-slate-200'
                                        }`} />
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between text-sm text-slate-600">
                        {steps.map((s, idx) => (
                            <span key={idx} className={idx <= step ? 'font-semibold text-blue-600' : ''}>
                                {s.title}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Form */}
                <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="glass-card p-8 mb-8"
                >
                    <h2 className="text-2xl font-bold mb-6">{steps[step].title}</h2>

                    <div className="space-y-6">
                        {step === 0 && (
                            <>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold mb-2">Age</label>
                                        <input
                                            type="number"
                                            value={formData.age}
                                            onChange={(e) => handleInputChange('age', e.target.value)}
                                            className="input-field"
                                            placeholder="Enter your age"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-2">Gender</label>
                                        <select
                                            value={formData.gender}
                                            onChange={(e) => handleInputChange('gender', e.target.value)}
                                            className="input-field"
                                        >
                                            <option value="">Select gender</option>
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold mb-2">Weight (kg)</label>
                                        <input
                                            type="number"
                                            value={formData.weight}
                                            onChange={(e) => handleInputChange('weight', e.target.value)}
                                            className="input-field"
                                            placeholder="Enter your weight"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-2">Height (cm)</label>
                                        <input
                                            type="number"
                                            value={formData.height}
                                            onChange={(e) => handleInputChange('height', e.target.value)}
                                            className="input-field"
                                            placeholder="Enter your height"
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {step === 1 && (
                            <>
                                <div>
                                    <label className="block text-sm font-semibold mb-3">Activity Level</label>
                                    <div className="space-y-2">
                                        {activityLevels.map((level) => (
                                            <label
                                                key={level.value}
                                                className={`flex items-center p-4 glass rounded-xl cursor-pointer transition-all ${formData.activity_level === level.value ? 'ring-2 ring-blue-600' : ''
                                                    }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="activity_level"
                                                    value={level.value}
                                                    checked={formData.activity_level === level.value}
                                                    onChange={(e) => handleInputChange('activity_level', e.target.value)}
                                                    className="mr-3"
                                                />
                                                <span>{level.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold mb-3">Current Fitness Level</label>
                                    <div className="grid grid-cols-3 gap-3">
                                        {['beginner', 'intermediate', 'advanced'].map((level) => (
                                            <button
                                                key={level}
                                                type="button"
                                                onClick={() => handleInputChange('current_fitness_level', level)}
                                                className={`p-4 glass rounded-xl capitalize font-medium transition-all ${formData.current_fitness_level === level ? 'ring-2 ring-blue-600 bg-blue-50' : ''
                                                    }`}
                                            >
                                                {level}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}

                        {step === 2 && (
                            <>
                                <div>
                                    <label className="block text-sm font-semibold mb-3">Health Goals (Select all that apply)</label>
                                    <div className="grid md:grid-cols-2 gap-3">
                                        {healthGoalsOptions.map((goal) => (
                                            <label
                                                key={goal}
                                                className={`flex items-center p-4 glass rounded-xl cursor-pointer transition-all ${formData.health_goals.includes(goal) ? 'ring-2 ring-purple-600 bg-purple-50' : ''
                                                    }`}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={formData.health_goals.includes(goal)}
                                                    onChange={() => toggleArrayField('health_goals', goal)}
                                                    className="mr-3"
                                                />
                                                <span className="capitalize">{goal.replace('_', ' ')}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold mb-2">Dietary Preferences</label>
                                    <select
                                        value={formData.dietary_preferences}
                                        onChange={(e) => handleInputChange('dietary_preferences', e.target.value)}
                                        className="input-field"
                                    >
                                        <option value="none">No restrictions</option>
                                        <option value="vegetarian">Vegetarian</option>
                                        <option value="vegan">Vegan</option>
                                        <option value="pescatarian">Pescatarian</option>
                                        <option value="keto">Keto</option>
                                    </select>
                                </div>
                            </>
                        )}
                    </div>
                </motion.div>

                {/* Navigation Buttons */}
                <div className="flex justify-between">
                    <button
                        onClick={handleBack}
                        disabled={step === 0}
                        className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronLeft className="w-5 h-5 mr-2" />
                        Back
                    </button>
                    <button onClick={handleNext} className="btn-primary">
                        {step === steps.length - 1 ? 'Generate Plan' : 'Next'}
                        <ChevronRight className="w-5 h-5 ml-2" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HealthAssessment;
