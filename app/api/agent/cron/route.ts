import { NextRequest, NextResponse } from 'next/server';
import { agent } from '@/lib/agent/boss';
import { assertCron } from '@/lib/authz';

/**
 * Cron Job endpoint for executing Agent directives
 * This runs automatically every 6 hours via Vercel Cron Jobs
 * 
 * Executes:
 * - Sales statistics check
 * - Marketing post generation
 * - Executive directives
 */
export async function GET(request: NextRequest) {
  try {
    const auth = assertCron(request);
    if (!auth.ok) {
      return NextResponse.json({ error: auth.message, success: false }, { status: auth.status });
    }

    const results: Array<{ tool: string; result: unknown }> = [];

    // 1. Check sales stats
    try {
      const statsResult = await agent.checkSalesStats();
      results.push({ tool: 'checkSalesStats', result: statsResult });
    } catch (error) {
      console.error('[CRON] Failed to check sales stats:', error);
    }

    // 2. Execute executive directives
    try {
      const directivesResults = await agent.executeDirectives();
      results.push({ tool: 'executeDirectives', result: directivesResults });
    } catch (error) {
      console.error('[CRON] Failed to execute directives:', error);
    }

    // 3. Generate marketing post (rotating styles)
    try {
      const styles: Array<'luxury' | 'nature' | 'minimalist'> = ['luxury', 'nature', 'minimalist'];
      const randomStyle = styles[Math.floor(Math.random() * styles.length)];
      const marketingResult = await agent.generateMarketingPost(randomStyle);
      results.push({ tool: 'generateMarketingPost', result: marketingResult });
    } catch (error) {
      console.error('[CRON] Failed to generate marketing post:', error);
    }

    return NextResponse.json({
      success: true,
      message: 'Cron job executed successfully',
      timestamp: new Date().toISOString(),
      results,
    });
  } catch (error) {
    console.error('[CRON] Error:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'An error occurred',
        success: false,
      },
      { status: 500 }
    );
  }
}
