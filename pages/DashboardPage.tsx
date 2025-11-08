
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { apiService } from '../services/apiService';
import type { Design } from '../types';
import Card from '../components/Card';

const ScoreBadge: React.FC<{ score: number | null }> = ({ score }) => {
    if (score === null) return <span className="text-sm text-gray-500">Not evaluated</span>;
    const getColor = () => {
        if (score >= 8) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
        if (score >= 6) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
    };
    return (
        <span className={`px-2.5 py-1 text-sm font-medium rounded-full ${getColor()}`}>
            {score.toFixed(1)}
        </span>
    );
};

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [designs, setDesigns] = useState<Design[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDesigns = async () => {
      if (user) {
        try {
          const userDesigns = await apiService.getDesignsForUser(user.id);
          userDesigns.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          setDesigns(userDesigns);
        } catch (error) {
          console.error("Failed to fetch designs", error);
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchDesigns();
  }, [user]);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">My Designs</h1>
        <Link
          to="/design/new"
          className="bg-primary hover:bg-primary-600 text-white font-bold py-2 px-4 rounded-md transition duration-300 flex items-center"
        >
           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          New Design
        </Link>
      </div>

      {isLoading ? (
        <p>Loading designs...</p>
      ) : designs.length === 0 ? (
        <Card>
            <div className="text-center py-12">
                <h3 className="text-xl font-semibold mb-2">No designs yet</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-4">Start by creating your first system design.</p>
                <Link
                  to="/design/new"
                  className="bg-primary hover:bg-primary-600 text-white font-bold py-2 px-4 rounded-md transition duration-300"
                >
                  Create New Design
                </Link>
            </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {designs.map(design => (
            <Card key={design.id} className="flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
              <div>
                <div className="flex justify-between items-start mb-2">
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">{design.title}</h2>
                    <ScoreBadge score={design.evaluation?.score ?? null} />
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
                  Created on: {new Date(design.createdAt).toLocaleDateString()}
                </p>
                <p className="text-gray-600 dark:text-gray-300 line-clamp-3">
                  {design.steps.problem}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to={`/design/${design.id}`}
                  className="w-full text-center bg-transparent hover:bg-primary-50 dark:hover:bg-gray-700 text-primary font-semibold py-2 px-4 border border-primary rounded-md transition duration-300 block"
                >
                  View Details
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
