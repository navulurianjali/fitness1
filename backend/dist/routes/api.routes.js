"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const nutrition_controller_1 = require("../controllers/nutrition.controller");
const workouts_controller_1 = require("../controllers/workouts.controller");
const router = (0, express_1.Router)();
// Nutrition Routes
router.post('/meals/scan', authMiddleware_1.authenticate, nutrition_controller_1.scanMeal);
router.post('/meals', authMiddleware_1.authenticate, nutrition_controller_1.logMeal);
router.get('/meals/today', authMiddleware_1.authenticate, nutrition_controller_1.getTodayMeals);
// Workout Routes
router.get('/plan/today', authMiddleware_1.authenticate, workouts_controller_1.getTodayPlan);
router.post('/sessions', authMiddleware_1.authenticate, workouts_controller_1.logSession);
exports.default = router;
