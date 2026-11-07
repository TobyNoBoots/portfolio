import { NextResponse } from "next/server";
import { Sample } from "./data.model";
import { db } from "@/prisma/db";


export async function getSamples() {
    let samplesArray: Sample[]
    try {
        samplesArray = await db.orm.public.Sample.all();
    } catch (error: any) {
        throw error;
    }

    return NextResponse.json({ samples: samplesArray }, { status: 200 });
}