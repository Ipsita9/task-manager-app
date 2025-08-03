
import React from 'react';
import Button from './Button';

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold">Task Manager</h1>
        </div>
        {user && (
          <div className="flex items-center space-x-4">
            <span>Welcome, {user.username}!</span>
            <Button
              variant="secondary"
              onClick={onLogout}
              className="text-sm"
            >
              Logout
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
