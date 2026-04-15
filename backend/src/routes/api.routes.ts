import { Router } from 'express';
import { authenticate } from '../middlewares/authMiddleware';
import { scanMeal, logMeal, getTodayMeals } from '../controllers/nutrition.controller';
import { getTodayPlan, logSession } from '../controllers/workouts.controller';

const router = Router();

// Nutrition Routes
router.post('/meals/scan', authenticate as any, scanMeal);
router.post('/meals', authenticate as any, logMeal);
router.get('/meals/today', authenticate as any, getTodayMeals);

// Workout Routes
router.get('/plan/today', authenticate as any, getTodayPlan);
router.post('/sessions', authenticate as any, logSession);

export default router;
