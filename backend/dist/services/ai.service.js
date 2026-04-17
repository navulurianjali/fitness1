"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateGroceryListMock = exports.generateWorkoutPlanMock = exports.parseMealFromImageMock = void 0;
const parseMealFromImageMock = async () => {
    return {
        foodName: "AI Scanned Chicken Salad",
        calories: 450,
        proteinG: 35,
        carbsG: 12,
        fatG: 18,
        quantity: 1,
        unit: "bowl"
    };
};
exports.parseMealFromImageMock = parseMealFromImageMock;
const generateWorkoutPlanMock = async (goal) => {
    return [
        { name: "Dumbbell Press", sets: 3, reps: 10, weightKg: 20 },
        { name: "Lat Pulldown", sets: 3, reps: 12, weightKg: 40 },
        { name: "Bulgarian Split Squat", sets: 3, reps: 10, weightKg: 15 },
        { name: "Core Plank", sets: 3, reps: 60, weightKg: 0 }
    ];
};
exports.generateWorkoutPlanMock = generateWorkoutPlanMock;
const generateGroceryListMock = async () => {
    return {
        produce: ["Spinach", "Tomatoes", "Avocado", "Bananas"],
        dairy: ["Greek Yogurt", "Almond Milk", "Cheddar Cheese"],
        protein: ["Chicken Breast", "Eggs", "Tofu"],
        pantry: ["Oats", "Olive Oil", "Brown Rice"]
    };
};
exports.generateGroceryListMock = generateGroceryListMock;
