// Routes for Habit
import { Router } from 'express'
import { createHabit, deleteHabit, getHabitById, getUserHabits, updateHabit } from '../controllers/habit.controller'

const router = Router();

router.post('/habits/', createHabit);
router.get('/habits/user/:userId', getUserHabits);
router.get('/habits/:id', getHabitById);
router.delete('/habits/:id', deleteHabit);
router.put('/habits/:id', updateHabit);

export default router;
