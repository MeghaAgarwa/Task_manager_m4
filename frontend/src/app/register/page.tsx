'use client';

import React, { useState} from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    async function handleRegister(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        try{
            const response = await fetch('http://localhost:8000/users/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if(!response.ok){
            throw new Error('Failed to register user: ' +response.status + ': ' + response.statusText);
        }
        console.log('User registered successfully:', data);
        router.push('/login');
    }
        catch (err) {
            console.error('Error registering user:', err);
            setError(err instanceof Error ? err.message:'Error registering user:');
        }
    }

    return (
    <main>
        <form onSubmit={(e)=>handleRegister(e)}>
        <h1>Register</h1>  
        <input type="text" 
                placeholder="Username"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}/>
        <input type="password" 
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}/>
        <button type="submit">Register</button>
        <p className="text-red-500">{error ? error:null}</p>
        <p>Alreday have an account?</p>
        <p><a href="/login" className="underline">Login</a></p>
        
        </form>
    </main>     
  );
}