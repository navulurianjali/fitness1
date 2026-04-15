import { Request, Response } from 'express';
import { generateWorkoutPlanMock } from '../services/ai.service';
import prisma from '../utils/prisma';

export const getTodayPlan = async (req: Request, res: Response) => {
  try {
    // Assuming user goal can be fetched or passed
    const plan = await generateWorkoutPlanMock("build_muscle");
    res.status(200).json({ plan });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get plan' });
  }
};

export const logSession = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { name, durationMins, caloriesBurned, exercises } = req.body;
    
    const session = await prisma.workoutSession.create({
      data: { 
        userId, 
        name, 
        durationMins, 
        caloriesBurned: caloriesBurned || 0,
        exercises: JSON.stringify(exercises || []) 
      }
    });

    res.status(201).json({ session });
  } catch (err) {
    res.status(500).json({ error: 'Failed to log session' });
  }
};
