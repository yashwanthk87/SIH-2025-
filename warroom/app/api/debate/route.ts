import { generateDebateState } from '@/lib/mockData';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
    const debateState = generateDebateState();
    return NextResponse.json(debateState);
}
