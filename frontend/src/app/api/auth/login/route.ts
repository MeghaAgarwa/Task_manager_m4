import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
    try{
        const { email, password } = await request.json();

        const formData = new URLSearchParams();
        formData.append("username", email);
        formData.append("password", password);

        const response = await fetch('http://localhost:8000/auth/login',{
            method: 'POST',
            headers: {'Content-Type': 'application/x-www-form-urlencoded'},
            body: formData
        });

        const data = await response.json();

        if(!response.ok){
            return NextResponse.json({ detail: data.detail || 'Login failed' }, { status: response.status });
        }
        //console.log('User logged in successfully:',data.access_token);
        const cookieStore = await cookies();
        console.log('cookieStore:', cookieStore);
        cookieStore.set("access_token", data.access_token, { httpOnly: true, path: "/" });// name, value and options - arguments
        console.log('after settingcookieStore:', cookieStore);

        return NextResponse.json({ message: 'Login successful' });
    }
    catch(error){
        return NextResponse.json({ detail: error }, { status:500 });
    }
}