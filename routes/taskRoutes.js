
const express = require('express');
const router = express.Router();
const { getTasks, createTask, updateTask, deleteTask } = require('../controllers/taskController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes are protected with authentication middleware
router.use(authMiddleware);

// GET /api/tasks - Get all tasks for the authenticated user
router.get('/', getTasks);

// POST /api/tasks - Create a new task
router.post('/', createTask);

// PUT /api/tasks/:id - Update a specific task
router.put('/:id', updateTask);

// DELETE /api/tasks/:id - Delete a specific task
router.delete('/:id', deleteTask);

module.exports = router;
