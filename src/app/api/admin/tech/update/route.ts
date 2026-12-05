import { updateTech } from "@/components/Requests";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
    return updateTech(request);
}