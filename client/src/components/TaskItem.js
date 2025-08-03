
import React from 'react';
import Button from './Button';

const TaskItem = ({ task, onEdit, onDelete, onToggleComplete }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    return new Date(dateString).toLocaleDateString();
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className={`border rounded-lg p-4 mb-4 ${task.completed ? 'bg-gray-100' : 'bg-white'}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className={`text-lg font-semibold ${task.completed ? 'line-through text-gray-500' : ''}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className={`text-gray-600 mt-1 ${task.completed ? 'line-through' : ''}`}>
              {task.description}
            </p>
          )}
          <div className="flex items-center mt-2 space-x-4">
            <span className={`text-sm font-medium ${getPriorityColor(task.priority)}`}>
              Priority: {task.priority}
            </span>
            <span className="text-sm text-gray-500">
              Due: {formatDate(task.dueDate)}
            </span>
          </div>
        </div>
        <div className="flex space-x-2 ml-4">
          <Button
            variant={task.completed ? 'secondary' : 'success'}
            onClick={() => onToggleComplete(task._id)}
            className="text-sm"
          >
            {task.completed ? 'Undo' : 'Complete'}
          </Button>
          <Button
            variant="primary"
            onClick={() => onEdit(task)}
            className="text-sm"
          >
            Edit
          </Button>
          <Button
            variant="danger"
            onClick={() => onDelete(task._id)}
            className="text-sm"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
