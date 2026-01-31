/**
 * Database-backed Agent Action Logger
 * Saves all autonomous actions to the database for permanent storage
 */

import { AgentAction } from './boss';
import { prisma } from '@/lib/prisma';

/**
 * Save agent action to database
 */
export async function logAgentActionToDB(action: AgentAction): Promise<void> {
  try {
    await prisma.agentAction.create({
      data: {
        id: action.id,
        timestamp: action.timestamp,
        type: action.type,
        action: action.action,
        details: action.details as object,
        userId: action.userId || null,
        status: 'success',
        errorMessage: null,
      },
    });
    
    console.log('[AGENT DB LOG]', action.id, action.type);
  } catch (error) {
    console.error('[AGENT DB LOG] Failed to save action:', error);
    // Don't throw - logging shouldn't break the application
  }
}

/**
 * Get agent logs from database
 */
export async function getAgentLogsFromDB(limit: number = 100): Promise<AgentAction[]> {
  try {
    const actions = await prisma.agentAction.findMany({
      take: limit,
      orderBy: { timestamp: 'desc' },
    });

    return actions.map(convertDbActionToAgentAction);
  } catch (error) {
    console.error('[AGENT DB LOG] Failed to fetch logs:', error);
    return [];
  }
}

/**
 * Get agent logs by type from database
 */
export async function getAgentLogsByTypeFromDB(
  type: AgentAction['type'],
  limit: number = 100
): Promise<AgentAction[]> {
  try {
    const actions = await prisma.agentAction.findMany({
      where: { type },
      take: limit,
      orderBy: { timestamp: 'desc' },
    });

    return actions.map(convertDbActionToAgentAction);
  } catch (error) {
    console.error('[AGENT DB LOG] Failed to fetch logs by type:', error);
    return [];
  }
}

/**
 * Get agent logs by user from database
 */
export async function getAgentLogsByUserFromDB(
  userId: string,
  limit: number = 100
): Promise<AgentAction[]> {
  try {
    const actions = await prisma.agentAction.findMany({
      where: { userId },
      take: limit,
      orderBy: { timestamp: 'desc' },
    });

    return actions.map(convertDbActionToAgentAction);
  } catch (error) {
    console.error('[AGENT DB LOG] Failed to fetch logs by user:', error);
    return [];
  }
}

/**
 * Convert database action to AgentAction format
 */
function convertDbActionToAgentAction(dbAction: {
  id: string;
  timestamp: Date;
  type: string;
  action: string;
  details: unknown;
  userId: string | null;
}): AgentAction {
  return {
    id: dbAction.id,
    timestamp: dbAction.timestamp,
    type: dbAction.type as AgentAction['type'],
    action: dbAction.action,
    details: dbAction.details as Record<string, unknown>,
    userId: dbAction.userId || undefined,
  };
}
