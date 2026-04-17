"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTodayMeals = exports.logMeal = exports.scanMeal = void 0;
const ai_service_1 = require("../services/ai.service");
const prisma_1 = __importDefault(require("../utils/prisma"));
const scanMeal = async (req, res) => {
    try {
        // In a real app, parse req.file.path from multer and send to OpenAI
        const aiResult = await (0, ai_service_1.parseMealFromImageMock)();
        res.status(200).json({ parsedMeal: aiResult });
    }
    catch (err) {
        res.status(500).json({ error: 'Failed to scan meal' });
    }
};
exports.scanMeal = scanMeal;
const logMeal = async (req, res) => {
    try {
        const userId = req.user.id;
        const { mealType, foodName, calories, proteinG, carbsG, fatG, quantity, unit } = req.body;
        const meal = await prisma_1.default.mealLog.create({
            data: { userId, mealType, foodName, calories, proteinG, carbsG, fatG, quantity, unit }
        });
        res.status(201).json({ meal });
    }
    catch (err) {
        res.status(500).json({ error: 'Failed to log meal' });
    }
};
exports.logMeal = logMeal;
const getTodayMeals = async (req, res) => {
    try {
        const userId = req.user.id;
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);
        const meals = await prisma_1.default.mealLog.findMany({
            where: { userId, loggedAt: { gte: startOfDay } }
        });
        res.status(200).json({ meals });
    }
    catch (err) {
        res.status(500).json({ error: 'Failed to fetch meals' });
    }
};
exports.getTodayMeals = getTodayMeals;
