import { NextRequest, NextResponse } from 'next/server';
import { agent } from '@/lib/agent/boss';
import { BackgroundStyle } from '@/types';
import { assertAdmin } from '@/lib/authz';
import { checkRateLimit, getRateLimitIdentifier, RATE_LIMITS } from '@/lib/rate-limit';

export async function POST(request: NextRequest) {
  try {
    const auth = assertAdmin(request);
    if (!auth.ok) {
      return NextResponse.json({ error: auth.message, success: false }, { status: auth.status });
    }

    // Rate limiting - protect against abuse
    const identifier = getRateLimitIdentifier(request);
    const rateLimitResult = checkRateLimit(identifier, RATE_LIMITS.AGENT_RUN);
    
    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          error: 'Rate limit exceeded. Please try again later.',
          retryAfter: Math.ceil((rateLimitResult.resetAt - Date.now()) / 1000),
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': rateLimitResult.limit.toString(),
            'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
            'X-RateLimit-Reset': new Date(rateLimitResult.resetAt).toISOString(),
            'Retry-After': Math.ceil((rateLimitResult.resetAt - Date.now()) / 1000).toString(),
          },
        }
      );
    }

    const { tool, parameters } = await request.json();

    if (!tool) {
      return NextResponse.json(
        { error: 'Tool name is required' },
        { status: 400 }
      );
    }

    let result;

    switch (tool) {
      case 'refundCredit':
        const { userId, amount = 1, reason = 'Service error compensation' } = parameters || {};
        if (!userId) {
          return NextResponse.json(
            { error: 'userId is required for refundCredit' },
            { status: 400 }
          );
        }
        result = await agent.refundCredit(userId, amount, reason);
        break;

      case 'generateMarketingPost':
        const { productType = 'luxury' } = parameters || {};
        result = await agent.generateMarketingPost(productType as BackgroundStyle);
        
        // If webhook URL is configured, automatically send the post
        if (result.success && process.env.AGENT_WEBHOOK_URL) {
          const webhookResult = await agent.sendWebhook(
            result.action.details.postText as string,
            result.action.details.imageUrl as string | undefined,
            'linkedin'
          );
          // Combine actions
          result.action.details.webhookSent = webhookResult.success;
          result.message += webhookResult.success ? ' Post sent to webhook.' : ' Webhook failed.';
        }
        break;

      case 'checkSalesStats':
        result = await agent.checkSalesStats();
        break;

      case 'handleError':
        const { error, userId: errorUserId, context } = parameters || {};
        if (!error) {
          return NextResponse.json(
            { error: 'error is required for handleError' },
            { status: 400 }
          );
        }
        const errorObj = error instanceof Error ? error : new Error(String(error));
        result = await agent.handleError(errorObj, errorUserId, context);
        break;

      case 'sendWebhook':
        const { postText, imageUrl, platform = 'linkedin' } = parameters || {};
        if (!postText) {
          return NextResponse.json(
            { error: 'postText is required for sendWebhook' },
            { status: 400 }
          );
        }
        result = await agent.sendWebhook(postText, imageUrl, platform);
        break;

      case 'executeDirectives':
        const results = await agent.executeDirectives();
        return NextResponse.json({
          success: true,
          actions: results.map(r => r.action),
          message: `Executed ${results.length} directive(s)`,
        });

      case 'checkUserActivity':
        const { userId: activityUserId, lastActivity } = parameters || {};
        if (!activityUserId || !lastActivity) {
          return NextResponse.json(
            { error: 'userId and lastActivity are required for checkUserActivity' },
            { status: 400 }
          );
        }
        const activityResult = await agent.checkUserActivity(activityUserId, new Date(lastActivity));
        if (!activityResult) {
          return NextResponse.json({
            success: true,
            message: 'User is active, no retention action needed',
          });
        }
        result = activityResult;
        break;

      case 'checkCreditUsage':
        const { userId: usageUserId, creditsUsed, creditsTotal } = parameters || {};
        if (!usageUserId || creditsUsed === undefined || creditsTotal === undefined) {
          return NextResponse.json(
            { error: 'userId, creditsUsed, and creditsTotal are required for checkCreditUsage' },
            { status: 400 }
          );
        }
        const usageResult = await agent.checkCreditUsage(usageUserId, creditsUsed, creditsTotal);
        if (!usageResult) {
          return NextResponse.json({
            success: true,
            message: 'Credit usage is normal, no upsell needed',
          });
        }
        result = usageResult;
        break;

      case 'checkImageQuality':
        const { userId: qualityUserId, imageUrl: qualityImageUrl, qualityIssue } = parameters || {};
        if (!qualityUserId || !qualityImageUrl || !qualityIssue) {
          return NextResponse.json(
            { error: 'userId, imageUrl, and qualityIssue are required for checkImageQuality' },
            { status: 400 }
          );
        }
        result = await agent.checkImageQuality(qualityUserId, qualityImageUrl, qualityIssue);
        break;

      case 'generateViralContent':
        const { userId: viralUserId, imageUrl: viralImageUrl } = parameters || {};
        if (!viralUserId || !viralImageUrl) {
          return NextResponse.json(
            { error: 'userId and imageUrl are required for generateViralContent' },
            { status: 400 }
          );
        }
        result = await agent.generateViralContent(viralUserId, viralImageUrl);
        break;

      default:
        return NextResponse.json(
          { error: `Unknown tool: ${tool}` },
          { status: 400 }
        );
    }

    return NextResponse.json({
      success: result.success,
      action: result.action,
      message: result.message,
    });
  } catch (error) {
    console.error('[AGENT API] Error:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'An error occurred',
        success: false,
      },
      { status: 500 }
    );
  }
}
