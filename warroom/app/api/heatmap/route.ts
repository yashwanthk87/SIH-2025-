import { generatePolicyHeatmap } from '@/lib/mockData';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
    const heatmap = generatePolicyHeatmap();
    return NextResponse.json(heatmap);
}
