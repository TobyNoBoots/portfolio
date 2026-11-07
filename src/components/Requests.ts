import { NextRequest, NextResponse } from "next/server";
import { Sample } from "./data.model";
import { db } from "@/prisma/db";


export async function getSamples() {
    let samplesArray: Sample[]
    try {
        samplesArray = await db.orm.public.Sample.all();
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ samples: samplesArray }, { status: 200 });
}

export async function createSample(request: NextRequest) {
    
    try {
    const body: any = await request.json();

    let name: string = body.name;
    let screenshots: ReadonlyArray<string> = body.screenshots;
    let thumbnail: string = body.thumbnail;
    let url: string = body.url;

    const result = await db.orm.public.Sample.create({name: name, screenshots:screenshots, thumbnail: thumbnail, url: url})
    return NextResponse.json({ success: result }, { status: 200 });

    } catch (error:any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
    
}