/**
 * Real Sales Statistics Calculator
 * Queries the database for actual revenue, costs, and profit data
 */

import { prisma } from '@/lib/prisma';

export interface SalesStats {
  totalRevenue: number;
  totalApiCost: number;
  netProfit: number;
  creditsUsed: number;
  creditsSold: number;
  transactionsCount: number;
  imagesGenerated: number;
}

/**
 * Calculate real sales statistics from database
 */
export async function calculateSalesStats(startDate?: Date, endDate?: Date): Promise<SalesStats> {
  try {
    const start = startDate || new Date(new Date().setHours(0, 0, 0, 0)); // Start of today
    const end = endDate || new Date(); // Now

    // Get all completed transactions in the period
    const transactions = await prisma.transaction.findMany({
      where: {
        status: 'completed',
        createdAt: {
          gte: start,
          lte: end,
        },
      },
    });

    // Calculate total revenue (in dollars, convert from cents)
    const totalRevenue = transactions.reduce((sum, tx) => sum + tx.amount, 0) / 100;

    // Calculate total credits sold
    const creditsSold = transactions.reduce((sum, tx) => sum + tx.credits, 0);

    // Count transactions
    const transactionsCount = transactions.length;

    // Get all images generated in the period (this represents API calls)
    const images = await prisma.image.findMany({
      where: {
        createdAt: {
          gte: start,
          lte: end,
        },
      },
    });

    const imagesGenerated = images.length;
    const creditsUsed = imagesGenerated; // Each image generation costs 1 credit

    // Calculate API costs: $0.03 per image generation
    const API_COST_PER_GENERATION = 0.03;
    const totalApiCost = imagesGenerated * API_COST_PER_GENERATION;

    // Calculate net profit
    const netProfit = totalRevenue - totalApiCost;

    return {
      totalRevenue,
      totalApiCost,
      netProfit,
      creditsUsed,
      creditsSold,
      transactionsCount,
      imagesGenerated,
    };
  } catch (error) {
    console.error('[STATS] Error calculating sales stats:', error);
    // Return zeros if database query fails
    return {
      totalRevenue: 0,
      totalApiCost: 0,
      netProfit: 0,
      creditsUsed: 0,
      creditsSold: 0,
      transactionsCount: 0,
      imagesGenerated: 0,
    };
  }
}

/**
 * Get daily sales statistics (last 24 hours)
 */
export async function getDailyStats(): Promise<SalesStats> {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return calculateSalesStats(yesterday);
}

/**
 * Get weekly sales statistics (last 7 days)
 */
export async function getWeeklyStats(): Promise<SalesStats> {
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  return calculateSalesStats(weekAgo);
}
