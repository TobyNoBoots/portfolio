import { Sample } from '@/components/data.model'
import { NextResponse } from 'next/server'
import { getSamples } from '@/components/Requests' 


export async function GET() {
    return getSamples();
}