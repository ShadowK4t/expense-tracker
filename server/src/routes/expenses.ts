import { Router, Request, Response } from 'express';
import db from '../db/database';

const router = Router();

// GET all expenses.
router.get('/', (req: Request, res: Response) => {
    const expenses = db.prepare('SELECT * FROM expenses ORDER BY date DESC').all()
    res.json(expenses);
});

// POST a new expense
router.post('/', (req: Request, res: Response) => {
    const { amount, category, description, date } = req.body;

    const stmt = db.prepare(
        'INSERT INTO expenses (amount, category, description, date) VALUES (?, ?, ?, ?)'
    );

    const result = stmt.run(amount, category, description, date);
    res.status(201).json({ id: result.lastInsertRowid, amount, category, description, date});
});

// DELETE an expense
router.delete('/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    db.prepare('DELETE FROM expenses WHERE id = ?').run(id);
    res.status(204).send();
});

export default router;
