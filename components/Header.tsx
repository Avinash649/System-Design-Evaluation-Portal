
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/dashboard" className="text-2xl font-bold text-primary dark:text-primary-400">
              SysDesign AI
            </Link>
          </div>
          <div className="flex items-center">
            {user && (
              <>
                <span className="text-gray-600 dark:text-gray-300 mr-4 hidden sm:block">Welcome, {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="bg-primary hover:bg-primary-600 text-white font-bold py-2 px-4 rounded-md transition duration-300"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
