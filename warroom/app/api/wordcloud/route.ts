import { generateWordCloud } from '@/lib/mockData';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
    const wordCloud = generateWordCloud();
    return NextResponse.json(wordCloud);
}
