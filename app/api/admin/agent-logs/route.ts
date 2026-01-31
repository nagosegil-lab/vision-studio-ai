import { NextRequest, NextResponse } from 'next/server';
import { getAgentLogs, getAgentLogsByType } from '@/lib/agent/logger';
import { assertAdmin } from '@/lib/authz';

export async function GET(request: NextRequest) {
  try {
    const auth = assertAdmin(request);
    if (!auth.ok) {
      return NextResponse.json({ error: auth.message, success: false }, { status: auth.status });
    }
    
    const searchParams = request.nextUrl.searchParams;
    const type = searchParams.get('type') as 'refund' | 'marketing' | 'stats' | 'error_handling' | 'webhook' | 'retention' | 'upsell' | 'quality_control' | 'viral_growth' | null;
    const limit = parseInt(searchParams.get('limit') || '100', 10);

    const logs = type 
      ? await getAgentLogsByType(type, limit)
      : await getAgentLogs(limit);

    return NextResponse.json({
      success: true,
      logs,
      count: logs.length,
    });
  } catch (error) {
    console.error('[ADMIN API] Error fetching logs:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'An error occurred',
        success: false,
      },
      { status: 500 }
    );
  }
}
