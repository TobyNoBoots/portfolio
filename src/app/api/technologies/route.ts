import { Tech } from '@/tools/data.model'
import { NextRequest } from 'next/server'
import { getTechs, createTech, deleteTech } from '@/components/Requests' 


export async function GET() {
    return getTechs();
}

export async function POST(request: NextRequest) {
    return createTech(request);
}

export async function DELETE(request: NextRequest) {
    return deleteTech(request);
}