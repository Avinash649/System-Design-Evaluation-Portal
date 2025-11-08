
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiService } from '../services/apiService';
import type { Design } from '../types';
import Card from '../components/Card';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-6">
    <h3 className="text-lg font-semibold text-primary dark:text-primary-400 border-b border-gray-200 dark:border-gray-700 pb-2 mb-3">{title}</h3>
    <div className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{children}</div>
  </div>
);

const DesignDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [design, setDesign] = useState<Design | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDesign = async () => {
      if (id) {
        try {
          const fetchedDesign = await apiService.getDesignById(id);
          setDesign(fetchedDesign || null);
        } catch (error) {
          console.error("Failed to fetch design", error);
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchDesign();
  }, [id]);

  if (isLoading) {
    return <div className="text-center p-10">Loading design details...</div>;
  }

  if (!design) {
    return <div className="text-center p-10">Design not found.</div>;
  }

  const { title, steps, evaluation } = design;
  const score = evaluation?.score ?? 0;
  const scoreColor = score >= 8 ? 'text-green-500' : score >= 6 ? 'text-yellow-500' : 'text-red-500';

  return (
    <div>
        <Link to="/dashboard" className="inline-flex items-center text-primary hover:underline mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Back to Dashboard
        </Link>
        <Card>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">{title}</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <h2 className="text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-200">Design Submission</h2>
                    <Section title="Problem Definition">{steps.problem}</Section>
                    <Section title="Requirements & Constraints">{steps.requirements}</Section>
                    <Section title="Architecture Sketch">{steps.architecture}</Section>
                    <Section title="Design Decisions & Trade-offs">{steps.decisions}</Section>
                </div>
                <div>
                    <Card className="bg-primary-50 dark:bg-gray-700 sticky top-24">
                        <h2 className="text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-200">AI Evaluation</h2>
                        {evaluation ? (
                            <>
                                <div className="text-center mb-4">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Overall Score</p>
                                    <p className={`text-6xl font-bold ${scoreColor}`}>{evaluation.score.toFixed(1)}</p>
                                </div>
                                <Section title="Feedback">{evaluation.feedback}</Section>
                                {evaluation.recommendations && evaluation.recommendations.length > 0 && (
                                     <div className="mt-6">
                                        <h3 className="text-lg font-semibold text-primary dark:text-primary-400 border-b border-gray-200 dark:border-gray-600 pb-2 mb-3">Recommendations</h3>
                                        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                                            {evaluation.recommendations.map((rec, index) => <li key={index}>{rec}</li>)}
                                        </ul>
                                    </div>
                                )}
                            </>
                        ) : (
                            <p>This design has not been evaluated yet.</p>
                        )}
                    </Card>
                </div>
            </div>
        </Card>
    </div>
  );
};

export default DesignDetailPage;
