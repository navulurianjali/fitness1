import { Request, Response } from 'express';
import { parseMealFromImageMock } from '../services/ai.service';
import prisma from '../utils/prisma';

export const scanMeal = async (req: Request, res: Response) => {
  try {
    // In a real app, parse req.file.path from multer and send to OpenAI
    const aiResult = await parseMealFromImageMock();
    res.status(200).json({ parsedMeal: aiResult });
  } catch (err) {
    res.status(500).json({ error: 'Failed to scan meal' });
  }
};

export const logMeal = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { mealType, foodName, calories, proteinG, carbsG, fatG, quantity, unit } = req.body;
    
    const meal = await prisma.mealLog.create({
      data: { userId, mealType, foodName, calories, proteinG, carbsG, fatG, quantity, unit }
    });
    res.status(201).json({ meal });
  } catch (err) {
    res.status(500).json({ error: 'Failed to log meal' });
  }
};

export const getTodayMeals = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    
    const meals = await prisma.mealLog.findMany({
      where: { userId, loggedAt: { gte: startOfDay } }
    });
    res.status(200).json({ meals });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch meals' });
  }
};
