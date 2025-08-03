
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Task Manager
          </h1>
          <p className="text-gray-600 mb-8">
            Organize your tasks efficiently and boost your productivity.
          </p>
          <div className="space-y-4">
            <Button
              variant="primary"
              onClick={() => navigate('/login')}
              className="w-full"
            >
              Login
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate('/register')}
              className="w-full"
            >
              Register
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
