import { Router } from 'express';
import type { Request, Response } from 'express';
import { getDatabase } from '../db.js';

const router = Router();

// GET /api/tasks
router.get('/', async (req: Request, res: Response) => {
  try {
    const { filter = 'all', includeCompleted = 'false', limit = 200, offset = 0 } = req.query;
    const db = getDatabase();
    const tasks = db.getTasks({
      filter: filter as 'inbox' | 'today' | 'upcoming' | 'all',
      includeCompleted: includeCompleted === 'true' || includeCompleted === '1',
      limit: Number(limit),
      offset: Number(offset),
    });
    res.json({ success: true, data: tasks });
  } catch (e) {
    console.error('Error fetching tasks:', e);
    res.status(500).json({ success: false, error: 'Failed to fetch tasks' });
  }
});

// POST /api/tasks
router.post('/', async (req: Request, res: Response) => {
  try {
    const { title, dueDate, completed } = req.body;
    const db = getDatabase();
    if (!title || typeof title !== 'string') {
      return res.status(400).json({ success: false, error: 'Missing title' });
    }
    const task = db.createTask({
      title: title.trim(),
      dueDate: dueDate || null,
      completed: Boolean(completed),
    });
    res.json({ success: true, data: task });
  } catch (e) {
    console.error('Error creating task:', e);
    res.status(500).json({ success: false, error: 'Failed to create task' });
  }
});

// GET /api/tasks/:id
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const db = getDatabase();
    const task = db.getTask(req.params.id);
    if (!task) return res.status(404).json({ success: false, error: 'Task not found' });
    res.json({ success: true, data: task });
  } catch (e) {
    console.error('Error fetching task:', e);
    res.status(500).json({ success: false, error: 'Failed to fetch task' });
  }
});

// PUT /api/tasks/:id
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { title, dueDate, completed, metadata } = req.body;
    const db = getDatabase();
    const updates: any = {};
    if (title !== undefined) updates.title = title;
    if (dueDate !== undefined) updates.dueDate = dueDate;
    if (completed !== undefined) updates.completed = completed;
    if (metadata !== undefined) updates.metadata = metadata;
    const task = db.updateTask(req.params.id, updates);
    if (!task) return res.status(404).json({ success: false, error: 'Task not found' });
    res.json({ success: true, data: task });
  } catch (e) {
    console.error('Error updating task:', e);
    res.status(500).json({ success: false, error: 'Failed to update task' });
  }
});

// DELETE /api/tasks/:id
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const db = getDatabase();
    const t = db.getTask(req.params.id);
    if (!t) return res.status(404).json({ success: false, error: 'Task not found' });
    db.deleteTask(req.params.id);
    res.json({ success: true });
  } catch (e) {
    console.error('Error deleting task:', e);
    res.status(500).json({ success: false, error: 'Failed to delete task' });
  }
});

export default router;
