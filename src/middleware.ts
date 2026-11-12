import { NextResponse, NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import {jwtVerify} from 'jose';
import { RequestCookie } from 'next/dist/compiled/@edge-runtime/cookies';
import { redirect } from 'next/navigation';

// the routes to use middleware on
export const config = {
    matcher: ['/admin/authorized/:path*']
}

// check and validate access token
export default async function middleware(req: NextRequest) {
    // get the access token from the headers
    const accessToken: RequestCookie | undefined = req.cookies.get("accessToken");
    
    // get the secret
    const secret = process.env.JWT_SECRET;
    
    
    // if the access token is found in the cookies
    if (accessToken) {
        // try to verify the token
        try {
            // encode the secret
            const secretKey = new TextEncoder().encode(secret);

            let verified = await jwtVerify(accessToken.value, secretKey!);
            
            return NextResponse.next();
            
        } catch (err) {
            console.log("JWT ERROR:", err);

            return NextResponse.redirect(new URL('/', req.url))
        }
    } else {
        return NextResponse.redirect(new URL('/', req.url))
    }    
    
}