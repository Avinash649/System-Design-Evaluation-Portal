
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { DesignStepData } from '../types';
import { apiService } from '../services/apiService';
import { useAuth } from '../hooks/useAuth';
import StepIndicator from '../components/StepIndicator';
import Spinner from '../components/Spinner';
import Card from '../components/Card';

const steps = ['Problem', 'Requirements', 'Architecture', 'Decisions'];

const NewDesignPage: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [title, setTitle] = useState('');
    const [designData, setDesignData] = useState<DesignStepData>({
        problem: '',
        requirements: '',
        architecture: '',
        decisions: ''
    });

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
        const { name, value } = e.target;
        if (name === 'title') {
            setTitle(value);
        } else {
            setDesignData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async () => {
        if (!user) return;
        setIsLoading(true);
        try {
            const evaluation = await apiService.evaluateDesign(designData);
            const newDesign = await apiService.saveDesign(user.id, title, designData, evaluation);
            navigate(`/design/${newDesign.id}`);
        } catch (error) {
            console.error("Failed to evaluate or save design", error);
            // Handle error state in UI
        } finally {
            setIsLoading(false);
        }
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 0:
                return (
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Design Title</label>
                        <input
                            type="text"
                            name="title"
                            id="title"
                            value={title}
                            onChange={handleChange}
                            placeholder="e.g., Scalable Chat Application"
                            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm mb-4"
                        />
                        <label htmlFor="problem" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Problem Definition</label>
                        <textarea
                            name="problem"
                            id="problem"
                            rows={8}
                            value={designData.problem}
                            onChange={handleChange}
                            placeholder="Describe the problem you are trying to solve. e.g., 'Design a scalable chat application for 1M concurrent users.'"
                            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                        />
                    </div>
                );
            case 1:
                return (
                     <div>
                        <label htmlFor="requirements" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Requirements & Constraints</label>
                        <textarea
                            name="requirements"
                            id="requirements"
                            rows={8}
                            value={designData.requirements}
                            onChange={handleChange}
                            placeholder="List the functional and non-functional requirements. e.g., 'Real-time messaging, 1M users, low latency, high availability.'"
                            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                        />
                    </div>
                );
            case 2:
                return (
                     <div>
                        <label htmlFor="architecture" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Architecture Sketch</label>
                        <textarea
                            name="architecture"
                            id="architecture"
                            rows={8}
                            value={designData.architecture}
                            onChange={handleChange}
                            placeholder="Describe the high-level architecture. e.g., 'Frontend: React; Backend: Node.js; DB: MongoDB; Queue: Redis; Deployment: AWS.'"
                            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                        />
                    </div>
                );
            case 3:
                 return (
                     <div>
                        <label htmlFor="decisions" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Design Decisions & Trade-offs</label>
                        <textarea
                            name="decisions"
                            id="decisions"
                            rows={8}
                            value={designData.decisions}
                            onChange={handleChange}
                            placeholder="Explain key design decisions and their trade-offs. e.g., 'Used WebSockets for real-time updates, Mongo for flexibility, Redis for message cache.'"
                            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                        />
                    </div>
                );
            default:
                return null;
        }
    };
    
    if (isLoading) {
        return (
            <div className="flex items-center justify-center" style={{minHeight: '60vh'}}>
                <Spinner message="The AI is analyzing your components, architecture, and trade-offs. This may take a moment." />
            </div>
        );
    }

    return (
        <Card>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-8 text-center">Create a New System Design</h1>
            <div className="mb-12 mt-8 px-4 sm:px-0">
                <StepIndicator steps={steps} currentStep={currentStep} />
            </div>
            
            <div className="mt-16">
                 {renderStepContent()}
            </div>

            <div className="mt-8 flex justify-between">
                <button
                    onClick={handleBack}
                    disabled={currentStep === 0}
                    className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-bold py-2 px-4 rounded-md transition duration-300 disabled:opacity-50"
                >
                    Back
                </button>
                {currentStep < steps.length - 1 ? (
                    <button
                        onClick={handleNext}
                        className="bg-primary hover:bg-primary-600 text-white font-bold py-2 px-4 rounded-md transition duration-300"
                    >
                        Next
                    </button>
                ) : (
                    <button
                        onClick={handleSubmit}
                        disabled={!title || !designData.problem || !designData.requirements || !designData.architecture || !designData.decisions}
                        className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-md transition duration-300 disabled:bg-green-300"
                    >
                        Submit for Evaluation
                    </button>
                )}
            </div>
        </Card>
    );
};

export default NewDesignPage;
