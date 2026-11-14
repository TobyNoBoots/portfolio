import { createSample } from "@/components/Requests";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
    return createSample(request);
}