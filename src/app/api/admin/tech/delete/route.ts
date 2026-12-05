import { deleteTech } from "@/components/Requests";
import { NextRequest } from "next/server";

export async function DELETE(request: NextRequest) {
    return deleteTech(request);
}