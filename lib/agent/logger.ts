/**
 * Agent Action Logger
 * Stores all autonomous actions taken by the AI Agent
 * Now uses database for permanent storage
 */

import { AgentAction } from './boss';
import { logAgentActionToDB, getAgentLogsFromDB, getAgentLogsByTypeFromDB, getAgentLogsByUserFromDB } from './db-logger';

// Fallback in-memory store (only for development/fallback)
let actionLogs: AgentAction[] = [];
const MAX_LOGS = 100; // Small fallback cache

/**
 * Log agent action to database (primary) and memory (fallback)
 */
export async function logAgentAction(action: AgentAction): Promise<void> {
  // Save to database (primary storage)
  try {
    await logAgentActionToDB(action);
  } catch (error) {
    console.error('[AGENT LOG] Failed to save to database, using fallback:', error);
    // Fallback to in-memory
    actionLogs.unshift(action);
    if (actionLogs.length > MAX_LOGS) {
      actionLogs = actionLogs.slice(0, MAX_LOGS);
    }
  }
  
  console.log('[AGENT LOG]', action.id, action.type);
}

/**
 * Get agent logs from database (primary) or memory (fallback)
 */
export async function getAgentLogs(limit: number = 100): Promise<AgentAction[]> {
  try {
    return await getAgentLogsFromDB(limit);
  } catch (error) {
    console.error('[AGENT LOG] Failed to fetch from database, using fallback:', error);
    return actionLogs.slice(0, limit);
  }
}

/**
 * Get agent logs by type from database (primary) or memory (fallback)
 */
export async function getAgentLogsByType(type: AgentAction['type'], limit: number = 100): Promise<AgentAction[]> {
  try {
    return await getAgentLogsByTypeFromDB(type, limit);
  } catch (error) {
    console.error('[AGENT LOG] Failed to fetch by type from database, using fallback:', error);
    return actionLogs.filter(action => action.type === type).slice(0, limit);
  }
}

/**
 * Get agent logs by user from database (primary) or memory (fallback)
 */
export async function getAgentLogsByUser(userId: string, limit: number = 100): Promise<AgentAction[]> {
  try {
    return await getAgentLogsByUserFromDB(userId, limit);
  } catch (error) {
    console.error('[AGENT LOG] Failed to fetch by user from database, using fallback:', error);
    return actionLogs.filter(action => action.userId === userId).slice(0, limit);
  }
}

/**
 * Clear agent logs (fallback only - database logs persist)
 */
export function clearAgentLogs(): void {
  actionLogs = [];
  console.warn('[AGENT LOG] Cleared in-memory logs (database logs remain)');
}
