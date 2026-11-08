import { NextRequest, NextResponse } from "next/server";
import { Sample } from "@/tools/data.model";
import { db } from "@/prisma/db";
import { v2 as cloudinary } from "cloudinary";

// cloudinary config
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
    api_key: process.env.CLOUDINARY_API_KEY!,
    api_secret: process.env.CLOUDINARY_API_SECRET!,
});



// ------------------------------------------ samples ----------------------------
export async function getSamples() {
    
    // empty array to hold the samples
    let samplesArray: Sample[]

    try {
        // put the samples from the database into the array
        samplesArray = await db.orm.public.Sample.all();
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ samples: samplesArray }, { status: 200 });
}

export async function createSample(request: NextRequest) {

    try {
        // grab the body of the request
        const body: any = await request.json();

        // extract the parameters from the json body
        let name: string = body.name;
        let screenshots: ReadonlyArray<string> = body.screenshots;
        let thumbnail: string = body.thumbnail;
        let url: string = body.url;
        let description: string = body.description;


        // insert in the result into the database
        const result = await db.orm.public.Sample.create({name: name, screenshots:screenshots, thumbnail: thumbnail, url: url, description: description})

        return NextResponse.json({ result: "Sample created successfully" }, { status: 200 });

    } catch (error:any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
    
}

export async function deleteSample(request: NextRequest) {

    try {
        const body: any = await request.json();

        let id: number = body.id;

        if (id == null) {
            return NextResponse.json({ error: "JSON body must contain id" }, { status: 404 });
        }

        const result = await db.orm.public.Sample.where({ id: id }).delete();

        if (result != null) {
            return NextResponse.json({ result: "Sample deleted successfully" }, { status: 200 });
        } else {
            return NextResponse.json({ error: "No sample found" }, { status: 404 });
        }

    } catch (error:any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

}