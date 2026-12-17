import { NextResponse } from 'next/server';
import {cookies} from 'next/headers';
import {redirect} from "next/navigation";

export async function POST(request: Request) {
    try{
        const cookieStore = await cookies();
        const token = cookieStore.get("access_token")?.value;
        
        if(!token){
            return NextResponse.json(
                {detail: "Unauthorized"},
                {status: 401})
            }
        // Read body from the request
        const body = await request.json();

        // Forward request to FastAPI endpoint
        const response = await fetch('http://localhost:8000/tasks/',{
            method: "POST",
            headers:{"Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`     //JavaScript only evaluates ${...} placeholders inside backticks (`)
            },
            body: JSON.stringify(body) // Converting body object into JSON object
        });

        // Read the returned response
        const data = await response.json();

        // Return the response to frontend
        return NextResponse.json(data,{status:response.status});
    }
    catch(error){
        return NextResponse.json({detail: "Something went wrong"},
                                 {status: 500});
    }

}



