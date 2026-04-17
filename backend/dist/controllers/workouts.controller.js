"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logSession = exports.getTodayPlan = void 0;
const ai_service_1 = require("../services/ai.service");
const prisma_1 = __importDefault(require("../utils/prisma"));
const getTodayPlan = async (req, res) => {
    try {
        // Assuming user goal can be fetched or passed
        const plan = await (0, ai_service_1.generateWorkoutPlanMock)("build_muscle");
        res.status(200).json({ plan });
    }
    catch (err) {
        res.status(500).json({ error: 'Failed to get plan' });
    }
};
exports.getTodayPlan = getTodayPlan;
const logSession = async (req, res) => {
    try {
        const userId = req.user.id;
        const { name, durationMins, caloriesBurned, exercises } = req.body;
        const session = await prisma_1.default.workoutSession.create({
            data: {
                userId,
                name,
                durationMins,
                caloriesBurned: caloriesBurned || 0,
                exercises: JSON.stringify(exercises || [])
            }
        });
        res.status(201).json({ session });
    }
    catch (err) {
        res.status(500).json({ error: 'Failed to log session' });
    }
};
exports.logSession = logSession;
