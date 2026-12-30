import { generateMiniTilesData } from '@/lib/mockData';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
    const stats = generateMiniTilesData();
    return NextResponse.json(stats);
}
