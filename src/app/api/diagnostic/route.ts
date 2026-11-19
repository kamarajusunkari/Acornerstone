import { NextRequest, NextResponse } from 'next/server';
import { DIAGNOSTIC_PROBLEMS } from '@/lib/data';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const problemId = searchParams.get('problemId');
  const severityFilter = searchParams.get('severity');

  let results = [...DIAGNOSTIC_PROBLEMS];

  if (problemId) {
    const found = results.find(p => p.id === problemId);
    if (found) {
      return NextResponse.json({ success: true, data: found });
    }
    return NextResponse.json({ success: false, message: 'Problem ID not found' }, { status: 404 });
  }

  if (severityFilter && ['Critical', 'High', 'Moderate'].includes(severityFilter)) {
    results = results.filter(p => p.severity === severityFilter);
  }

  return NextResponse.json({
    success: true,
    count: results.length,
    data: results,
    timestamp: new Date().toISOString()
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { problemId, areaSqFt = 1000, ageYears = 5 } = body;

    const matched = DIAGNOSTIC_PROBLEMS.find(p => p.id === problemId);
    if (!matched) {
      return NextResponse.json({ success: false, message: 'Invalid diagnostic issue selected' }, { status: 400 });
    }

    // Server-side risk index calculation
    const baseRiskMultiplier = matched.severity === 'Critical' ? 1.5 : matched.severity === 'High' ? 1.25 : 1.0;
    const ageMultiplier = ageYears > 10 ? 1.3 : ageYears > 5 ? 1.15 : 1.0;
    const computedRiskScore = Math.min(100, Math.round(55 * baseRiskMultiplier * ageMultiplier));

    return NextResponse.json({
      success: true,
      diagnostic: matched,
      analysis: {
        riskScore: computedRiskScore,
        riskClassification: computedRiskScore > 75 ? 'Immediate Action Required' : computedRiskScore > 50 ? 'High Priority Remediation' : 'Preventive Maintenance',
        approximateTreatmentSqFt: areaSqFt,
        estimatedTimeframe: matched.severity === 'Critical' ? 'Immediate (24-48 Hours)' : 'Within 7 Days',
        recommendedSiteVisit: true
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 500 });
  }
}
