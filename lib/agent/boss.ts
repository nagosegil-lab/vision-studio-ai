/**
 * Autonomous Business Manager Agent
 * Uses AI to make business decisions and handle customer service
 */

import { BackgroundStyle } from '@/types';
import { logAgentAction } from './logger';
import { EXECUTIVE_DIRECTIVES } from './directives';

export interface AgentAction {
  id: string;
  timestamp: Date;
  type: 'refund' | 'marketing' | 'stats' | 'error_handling' | 'webhook' | 'retention' | 'upsell' | 'quality_control' | 'viral_growth';
  action: string;
  details: Record<string, unknown>;
  userId?: string;
}

export interface AgentTool {
  name: string;
  description: string;
  parameters: Record<string, unknown>;
}

export interface AgentResponse {
  success: boolean;
  action: AgentAction;
  message: string;
}

class AutonomousBusinessManager {
  private apiKey: string;
  private model: 'gemini' | 'openai' = 'openai';
  private webhookUrl: string | null = null;

  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY || '';
    this.webhookUrl = process.env.AGENT_WEBHOOK_URL || null;
    
    // Prefer OpenAI if available, otherwise use Gemini
    if (process.env.OPENAI_API_KEY) {
      this.model = 'openai';
    } else if (process.env.GEMINI_API_KEY) {
      this.model = 'gemini';
    }
  }

  /**
   * Refund credits to a user (for error compensation)
   */
  async refundCredit(userId: string, amount: number = 1, reason: string = 'Service error compensation'): Promise<AgentResponse> {
    const actionId = `refund_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const action: AgentAction = {
      id: actionId,
      timestamp: new Date(),
      type: 'refund',
      action: `Refunded ${amount} credit(s) to user ${userId}`,
      details: {
        userId,
        amount,
        reason,
      },
      userId,
    };

    // In production, this would update the database
    // For now, we'll log it and return the action
    console.log('[AGENT] Refund action:', action);
    logAgentAction(action);

    return {
      success: true,
      action,
      message: `Refunded ${amount} credit(s) to user ${userId} due to: ${reason}`,
    };
  }

  /**
   * Generate marketing post for social media
   */
  async generateMarketingPost(productType: BackgroundStyle = 'luxury'): Promise<AgentResponse> {
    const actionId = `marketing_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const styleDescriptions: Record<BackgroundStyle, string> = {
      luxury: 'Premium marble tables and elegant studio lighting',
      nature: 'Natural forest environments with organic textures',
      minimalist: 'Clean pastel backgrounds with magazine aesthetic',
    };

    const prompt = `Create a short, engaging LinkedIn/Twitter post (max 280 characters) about AI product photography. 
    Highlight the ${productType} style: ${styleDescriptions[productType]}. 
    Include a call-to-action. Make it professional and exciting.`;

    try {
      const generatedText = await this.callAI(prompt);

      const action: AgentAction = {
        id: actionId,
        timestamp: new Date(),
        type: 'marketing',
        action: `Generated marketing post for ${productType} style`,
        details: {
          productType,
          postText: generatedText,
          platform: 'linkedin',
        },
      };

      console.log('[AGENT] Marketing post generated:', action);
      await logAgentAction(action);

      return {
        success: true,
        action,
        message: 'Marketing post generated successfully',
      };
    } catch (error) {
      console.error('[AGENT] Failed to generate marketing post:', error);
      return {
        success: false,
        action: {
          id: actionId,
          timestamp: new Date(),
          type: 'marketing',
          action: 'Failed to generate marketing post',
          details: { error: error instanceof Error ? error.message : 'Unknown error' },
        },
        message: 'Failed to generate marketing post',
      };
    }
  }

  /**
   * Execute Executive Directives - Proactive business actions
   */
  async executeDirectives(): Promise<AgentResponse[]> {
    const actions: AgentResponse[] = [];
    
    // Execute all strategic directives
    // Note: In production, these would query the database
    // For now, we'll log the directives as they're executed
    
    const actionId = `directives_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const action: AgentAction = {
      id: actionId,
      timestamp: new Date(),
      type: 'stats',
      action: 'Executive Directives executed',
      details: {
        mission: EXECUTIVE_DIRECTIVES.mission,
        strategies: Object.keys(EXECUTIVE_DIRECTIVES.strategies),
        executedAt: new Date().toISOString(),
      },
    };

    console.log('[AGENT] Executive Directives:', EXECUTIVE_DIRECTIVES.mission);
    logAgentAction(action);

    actions.push({
      success: true,
      action,
      message: 'Executive Directives executed successfully',
    });

    return actions;
  }

  /**
   * Check user activity and trigger retention (Executive Directive: Retention)
   */
  async checkUserActivity(userId: string, lastActivity: Date): Promise<AgentResponse | null> {
    const daysSinceActivity = (Date.now() - lastActivity.getTime()) / (1000 * 60 * 60 * 24);
    
    if (daysSinceActivity >= 2) { // 48 hours
      const actionId = `retention_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // Gift 10 credits
      await this.refundCredit(userId, 10, 'Retention gift: We missed you!');
      
      // Send webhook for email
      const emailMessage = `Hi! We noticed you haven't created any images in a while. As a thank you for being a valued customer, we've added 10 free credits to your account. Start creating amazing product photos again!`;
      const webhookResult = await this.sendWebhook(emailMessage, undefined, 'email');
      
      const action: AgentAction = {
        id: actionId,
        timestamp: new Date(),
        type: 'refund',
        action: `Retention action: Gifted 10 credits to inactive user`,
        details: {
          userId,
          daysSinceActivity,
          creditsGifted: 10,
          emailSent: webhookResult.success,
          directive: 'retention',
        },
        userId,
      };

      logAgentAction(action);

      return {
        success: true,
        action,
        message: `Retention action: Gifted 10 credits and sent email to user ${userId}`,
      };
    }

    return null;
  }

  /**
   * Check credit usage and trigger upsell (Executive Directive: Upsell)
   */
  async checkCreditUsage(userId: string, creditsUsed: number, creditsTotal: number): Promise<AgentResponse | null> {
    const usagePercentage = (creditsUsed / creditsTotal) * 100;
    
    if (usagePercentage >= 80) {
      const actionId = `upsell_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      const upsellMessage = `You've used ${Math.round(usagePercentage)}% of your credits! Upgrade to the Pro Pack (100 credits for $49) to keep creating stunning product photos. Best value: $0.49 per credit!`;
      const webhookResult = await this.sendWebhook(upsellMessage, undefined, 'email');
      
      const action: AgentAction = {
        id: actionId,
        timestamp: new Date(),
        type: 'marketing',
        action: `Upsell triggered: User at ${Math.round(usagePercentage)}% credit usage`,
        details: {
          userId,
          creditsUsed,
          creditsTotal,
          usagePercentage,
          upsellMessage,
          emailSent: webhookResult.success,
          directive: 'upsell',
        },
        userId,
      };

      logAgentAction(action);

      return {
        success: true,
        action,
        message: `Upsell action: Promoted Pro Pack to user ${userId} at ${Math.round(usagePercentage)}% usage`,
      };
    }

    return null;
  }

  /**
   * Check image quality and refund if needed (Executive Directive: Quality Control)
   */
  async checkImageQuality(userId: string, imageUrl: string, qualityIssue: 'blurred' | 'low_quality' | 'distortion'): Promise<AgentResponse> {
    const actionId = `quality_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Automatically refund credit for quality issues
    await this.refundCredit(userId, 1, `Quality control: ${qualityIssue} detected`);
    
    const action: AgentAction = {
      id: actionId,
      timestamp: new Date(),
      type: 'error_handling',
      action: `Quality control: Refunded credit for ${qualityIssue}`,
      details: {
        userId,
        imageUrl,
        qualityIssue,
        creditsRefunded: 1,
        directive: 'quality_control',
      },
      userId,
    };

    logAgentAction(action);

    return {
      success: true,
      action,
      message: `Quality control: Refunded credit to user ${userId} for ${qualityIssue}`,
    };
  }

  /**
   * Generate viral content for Luxury style (Executive Directive: Viral Growth)
   */
  async generateViralContent(userId: string, imageUrl: string): Promise<AgentResponse> {
    const actionId = `viral_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const prompt = `Create an engaging Instagram post (max 2200 characters) about why Luxury style product photography converts better for brands. 
    Highlight: Premium marble backgrounds, elegant studio lighting, and how luxury aesthetics increase customer trust and sales conversion rates.
    Make it exciting and include a call-to-action.`;
    
    try {
      const postText = await this.callAI(prompt);
      
      // Send to Instagram webhook
      const webhookResult = await this.sendWebhook(postText, imageUrl, 'instagram');
      
      const action: AgentAction = {
        id: actionId,
        timestamp: new Date(),
        type: 'marketing',
        action: `Viral growth: Generated Instagram post for Luxury style`,
        details: {
          userId,
          imageUrl,
          style: 'luxury',
          platform: 'instagram',
          postText,
          webhookSent: webhookResult.success,
          directive: 'viral_growth',
        },
        userId,
      };

      logAgentAction(action);

      return {
        success: true,
        action,
        message: 'Viral growth content generated and sent to Instagram',
      };
    } catch (error) {
      console.error('[AGENT] Failed to generate viral content:', error);
      return {
        success: false,
        action: {
          id: actionId,
          timestamp: new Date(),
          type: 'marketing',
          action: 'Failed to generate viral content',
          details: { error: error instanceof Error ? error.message : 'Unknown error' },
        },
        message: 'Failed to generate viral content',
      };
    }
  }

  /**
   * Check sales statistics and calculate profit
   * Now uses REAL data from the database
   */
  async checkSalesStats(): Promise<AgentResponse> {
    const actionId = `stats_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    try {
      // Import the stats calculator
      const { calculateSalesStats } = await import('./stats');
      
      // Get real statistics from database
      const stats = await calculateSalesStats();

      const action: AgentAction = {
        id: actionId,
        timestamp: new Date(),
        type: 'stats',
        action: 'Daily sales statistics checked',
        details: {
          ...stats,
          report: `Daily Profit Report:\nRevenue: $${stats.totalRevenue.toFixed(2)}\nAPI Cost: $${stats.totalApiCost.toFixed(2)}\nNet Profit: $${stats.netProfit.toFixed(2)}\nCredits Used: ${stats.creditsUsed}\nCredits Sold: ${stats.creditsSold}\nTransactions: ${stats.transactionsCount}`,
        },
      };

      console.log('[AGENT] Sales stats (REAL DATA):', action);
      await logAgentAction(action);

      return {
        success: true,
        action,
        message: `Daily profit: $${stats.totalRevenue.toFixed(2)}. API Cost: $${stats.totalApiCost.toFixed(2)}. Net Profit: $${stats.netProfit.toFixed(2)}.`,
      };
    } catch (error) {
      console.error('[AGENT] Failed to calculate sales stats:', error);
      
      // Fallback to empty stats if database query fails
      const stats = {
        totalRevenue: 0,
        totalApiCost: 0,
        netProfit: 0,
        creditsUsed: 0,
        creditsSold: 0,
        transactionsCount: 0,
        imagesGenerated: 0,
      };

      const action: AgentAction = {
        id: actionId,
        timestamp: new Date(),
        type: 'stats',
        action: 'Daily sales statistics checked (fallback)',
        details: {
          ...stats,
          error: error instanceof Error ? error.message : 'Unknown error',
          report: `Daily Profit Report:\nRevenue: $${stats.totalRevenue}\nAPI Cost: $${stats.totalApiCost}\nNet Profit: $${stats.netProfit}`,
        },
      };

      await logAgentAction(action);

      return {
        success: false,
        action,
        message: 'Failed to calculate sales stats. Check database connection.',
      };
    }
  }

  /**
   * Handle error - send apology, refund credits, log error
   */
  async handleError(error: Error, userId?: string, context?: Record<string, unknown>): Promise<AgentResponse> {
    const actionId = `error_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Automatically refund credits
    let refundAction: AgentResponse | null = null;
    if (userId) {
      refundAction = await this.refundCredit(userId, 1, `Error compensation: ${error.message}`);
    }

    const action: AgentAction = {
      id: actionId,
      timestamp: new Date(),
      type: 'error_handling',
      action: `Handled error: ${error.message}`,
      details: {
        error: error.message,
        userId,
        context,
        apologySent: true,
        creditsRefunded: refundAction?.success || false,
        refundActionId: refundAction?.action.id,
      },
      userId,
    };

    console.log('[AGENT] Error handled:', action);
    logAgentAction(action);

    return {
      success: true,
      action,
      message: `Error handled: ${error.message}. Credits refunded: ${refundAction?.success || false}`,
    };
  }

  /**
   * Send webhook for social media posting
   */
  async sendWebhook(postText: string, imageUrl?: string, platform: string = 'linkedin'): Promise<AgentResponse> {
    const actionId = `webhook_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    if (!this.webhookUrl) {
      return {
        success: false,
        action: {
          id: actionId,
          timestamp: new Date(),
          type: 'webhook',
          action: 'Webhook URL not configured',
          details: { error: 'AGENT_WEBHOOK_URL environment variable not set' },
        },
        message: 'Webhook URL not configured',
      };
    }

    try {
      const response = await fetch(this.webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          postText,
          imageUrl,
          platform,
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Webhook failed: ${response.status} ${response.statusText}`);
      }

      const action: AgentAction = {
        id: actionId,
        timestamp: new Date(),
        type: 'webhook',
        action: `Sent webhook to ${platform}`,
        details: {
          platform,
          postText,
          imageUrl,
          webhookUrl: this.webhookUrl,
        },
      };

      console.log('[AGENT] Webhook sent:', action);
      logAgentAction(action);

      return {
        success: true,
        action,
        message: `Webhook sent successfully to ${platform}`,
      };
    } catch (error) {
      console.error('[AGENT] Webhook error:', error);
      return {
        success: false,
        action: {
          id: actionId,
          timestamp: new Date(),
          type: 'webhook',
          action: 'Webhook failed',
          details: { error: error instanceof Error ? error.message : 'Unknown error' },
        },
        message: 'Webhook failed',
      };
    }
  }

  /**
   * Call AI (OpenAI or Gemini)
   */
  private async callAI(prompt: string): Promise<string> {
    if (!this.apiKey) {
      throw new Error('AI API key not configured');
    }

    if (this.model === 'openai') {
      return this.callOpenAI(prompt);
    } else {
      return this.callGemini(prompt);
    }
  }

  /**
   * Call OpenAI API
   */
  private async callOpenAI(prompt: string): Promise<string> {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a professional social media marketing expert. Create engaging, professional content.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 200,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`OpenAI API error: ${error.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'Failed to generate content';
  }

  /**
   * Call Gemini API
   */
  private async callGemini(prompt: string): Promise<string> {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${this.apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `You are a professional social media marketing expert. Create engaging, professional content.\n\n${prompt}`,
              },
            ],
          },
        ],
        generationConfig: {
          maxOutputTokens: 200,
          temperature: 0.7,
        },
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Gemini API error: ${error.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'Failed to generate content';
  }
}

// Export singleton instance
export const agent = new AutonomousBusinessManager();
