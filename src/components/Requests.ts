import { NextRequest, NextResponse } from "next/server";
import { Admin, Sample, Tech } from "@/tools/data.model";
import { db } from "@/prisma/db";
import { v2 as cloudinary } from "cloudinary";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { cookies } from "next/headers";
import sanitizeHtml from 'sanitize-html';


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
        // add '.include("techs")' to grab the associate techs
        samplesArray = await db.orm.public.Sample.include("techs").all();
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ samples: samplesArray }, { status: 200 });
}

export async function createSample(request: NextRequest) {

    try {
        // grab the body of the request
        const body: any = await request.formData();

        // extract the parameters from the json body
        let name: string = body.get("name");
        name = sanitizeHtml(name);

        let screenshots: string[] = [];
        
        let thumbnail: File = body.get("thumbnail");
        let thumbnailUrl: string = "";
        let url: string = body.get("url");
        url = sanitizeHtml(url);

        let description: string = body.get("description");
        description = sanitizeHtml(description);
        
        let techIds: number[] = JSON.parse(body.get("techs") as string);  
                
        if (thumbnail && thumbnail.size > 0) {
            // upload the file to cloudinary as a file stream:
            
            // get the bytes from the file
            const bytes: ArrayBuffer = await thumbnail.arrayBuffer();

            // buffer the bytes
            const bufferedData: Buffer<ArrayBuffer> = Buffer.from(bytes);

            // upload the stream to cloudinary
            thumbnailUrl = await uploadThumbnail(bufferedData);
        }

        // insert the result into the database
        const result = await db.orm.public.Sample.create({name: name, screenshots:screenshots, thumbnail: thumbnailUrl, url: url, description: description, techs: (techs) =>
  techs.connect(techIds.map((id) => ({id})))});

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

export async function updateSample(request: NextRequest) {

    try {
        const body: any = await request.formData();

        let id: number = parseInt(body.get("id"));
        let name: string = body.get("name");
        name = sanitizeHtml(name);
        let thumbnailUrl: string | undefined;
        let thumbnail: File = body.get("thumbnail");
        let url: string = body.get("url");
        url = sanitizeHtml(url);
        let description: string = body.get("description");
        description = sanitizeHtml(description);
        let techs: number[] = JSON.parse(body.get("techs") as string);  

        if (thumbnail && thumbnail.size > 0) {
            // upload the file to cloudinary as a file stream:
            
            // get the bytes from the file
            const bytes: ArrayBuffer = await thumbnail.arrayBuffer();

            // buffer the bytes
            const bufferedData: Buffer<ArrayBuffer> = Buffer.from(bytes);

            // upload the stream to cloudinary
            thumbnailUrl = await uploadThumbnail(bufferedData);
        }

        let updated = await db.transaction(async (db) => {
            // fetch current techs
            const current = await db.orm.public.Sample
                .where({ id })
                .include('techs', (t) => t.select('id'))
                .first();

            // disconnect all existing techs
            if (current?.techs?.length) {
                await db.orm.public.Sample
                .where({ id })
                .update({
                    techs: (tech) => tech.disconnect(current.techs.map((t) => ({ id: t.id }))),
                });
            }

            // connect new techs and update other fields
            const updated = await db.orm.public.Sample
                .where({ id })
                .update({
                name,
                url,
                description,
                techs: (tech) => tech.connect(techs.map((tech) => ({ id: tech }))),
                ...(thumbnailUrl != null && {thumbnail: thumbnailUrl}),
            });
        });


        return NextResponse.json({ success: updated }, { status: 200 });

    } catch (error:any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

// ------------------------------ technologies ---------------------------------
export async function getTechs() {
    
    // empty array to hold the technologies
    let techArray: Tech[]

    try {
        // put the technologies from the database into the array
        techArray = await db.orm.public.Tech.all();
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ technologies: techArray }, { status: 200 });
}

export async function createTech(request: NextRequest) {

    try {
        // grab the body of the request
        const body: any = await request.json();

        // extract the parameters from the json body
        let name: string = body.name;

        // insert the result into the database
        const result = await db.orm.public.Tech.create({name: name})

        return NextResponse.json({ result: "Technology created successfully" }, { status: 200 });

    } catch (error:any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
    
}


export async function deleteTech(request: NextRequest) {
    
    try {
        const body: any = await request.json();
        
        let id: number = body.id;

        if (id == null) {
            return NextResponse.json({ error: "JSON body must contain id" }, { status: 404 });
        }

        const result = await db.orm.public.Tech.where({ id: id }).delete();

        if (result != null) {
            return NextResponse.json({ result: "Tech deleted successfully" }, { status: 200 });
        } else {
            return NextResponse.json({ error: "No sample found" }, { status: 404 });
        }
        
    } catch (error:any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
    
}

export async function updateTech(request: NextRequest) {

    try {
        const body: any = await request.json();

        let id: number = body.id;
        let name: string = body.name;

        name = sanitizeHtml(name);

        if (id == null) {
            return NextResponse.json({ error: "JSON body must contain id" }, { status: 404 });
        }
        
        // change the name of the tech based on its id
        const result = await db.orm.public.Tech.where({ id: id }).updateAll({name: name});
        
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

// -------------- authentication
export async function login(request: NextRequest) {

    let passwordHash: string;
    
    try {
        let valid: boolean;
        // get the body of the request
        const body: any = await request.json();
        let user: string = body.user;
        let plaintextPassword: string = body.password;

        // get the credentials
        const result = await db.orm.public.Admin.first({ user: user});

        if (result) {
            passwordHash = result.passwordHash;
            valid = await bcrypt.compare(plaintextPassword, result.passwordHash);
        } else {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
        
        // if the login was valid
        if (valid) {
            // get the cookies
            const cookieStore = await cookies();

            const secret: string | undefined = process.env.JWT_SECRET;
            
            // create a json web token
            const accessToken = jwt.sign({loggedin: 'true'}, secret!)

            cookieStore.set('accessToken', accessToken, { maxAge: 6000, httpOnly: true})
            return NextResponse.json({ success: "Logged in!" }, { status: 200 });

        }

    } catch (error:any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

// --------------------- cloudinary upload
async function uploadThumbnail(bufferedData: Buffer): Promise<string> {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
            { folder: "portfolio-samples" },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result!.secure_url);
                }
            }
        ).end(bufferedData);
    });
}