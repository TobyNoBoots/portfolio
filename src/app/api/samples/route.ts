import { Sample } from '@/components/data.model'
import { NextRequest } from 'next/server'
import { getSamples, createSample, deleteSample } from '@/components/Requests' 


export async function GET() {
    return getSamples();
}

export async function POST(request: NextRequest) {
    return createSample(request);
}

export async function DELETE(request: NextRequest) {
    return deleteSample(request);
}