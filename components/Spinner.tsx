
import React from 'react';

interface SpinnerProps {
    message: string;
}

const Spinner: React.FC<SpinnerProps> = ({ message }) => (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-xl">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Evaluating Your Design...</h3>
        <p className="text-gray-600 dark:text-gray-400 mt-2">{message}</p>
    </div>
);

export default Spinner;
