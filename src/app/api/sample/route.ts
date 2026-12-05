import { getSamples } from '@/components/Requests' 


export async function GET() {
    return getSamples();
}