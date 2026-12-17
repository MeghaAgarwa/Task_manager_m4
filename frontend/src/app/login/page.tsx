'use client';

import {useState} from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage(){
  const router = useRouter();
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [error,setError] = useState('');
  
  async function handleLogin(e: React.SubmitEvent<HTMLFormElement>){
    e.preventDefault();
    try{
      const response = await fetch('api/auth/login',{ //we send the request to the intermediary route we created in route.ts
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email,password})
      });

      const data = await response.json();

      if(!response.ok){
        throw new Error(data.detail || 'Login failed');     //detail property set in main.py in fastapi backend
      }
      //console.log('User logged in successfully:',data.access_token);//test
      router.push('/dashboard');
    }
    catch(err){
      setError(err instanceof Error ? err.message:'Something went wrong');
    }
  }


  return (
    <main> 
      <h1>Login Page</h1>
      <p>Welcome to the LoginPage</p>
      <form onSubmit={handleLogin}>
        <input type="text"
                placeholder="Username"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}/>
        <input type="password"
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}/>
        <button type="submit">Login</button>
        { error && <p className="text-red-500">{error ? error:null}</p> }
        <p>Don't have an account?</p>
        <p><a href="/register" className="underline">Register</a></p>
      </form>
    </main>
  );
}





// 'use client';       // this tells Next.js that this component runs entirely inside the user's web browser, allowing us to capture mouse clicks, keystrokes, and live interface interactions natively

// //useState hooks- create localized memories for your component. useState('') tracks what the user is currently typing into the inputs (email, password) and gives us a slot to handle backend errors (errorMessage)
// import React, { useState } from 'react';

// export default function LoginPage() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [errorMessage, setErrorMessage] = useState('');


//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setErrorMessage('');

//     // FastAPI's OAuth2 default expects 'username' instead of 'email' in Form Data
//     const formData = new URLSearchParams();
//     formData.append('username', email);
//     formData.append('password', password);

//     try {
//       // 1. Fire a network request across the local port bridge
//       const response = await fetch('http://localhost:8000/auth/login', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/x-www-form-urlencoded',
//         },
//         body: formData,
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         // Handle incorrect passwords or invalid user errors from FastAPI
//         throw new Error(data.detail || 'Login failed. Please verify credentials.');
//       }

//       // 2. SUCCESS! Capture the incoming JWT string
//       console.log('Successfully Authenticated with FastAPI!', data);
      
//       // Save it locally in the browser's storage locker
//       localStorage.setItem('auth_token', data.access_token);
//       alert('Login Successful! Token stored safely.');

//     } catch (error: any) {
//       // 3. Catch networking errors or server crashes
//       setErrorMessage(error.message || 'Server connection refused.');
//     }
//   };


//   return (
//     <div className="bg-slate-900 flex items-center justify-center min-h-screen w-full p-4 text-slate-100">
      
//       {/* Login Card Container */}
//       <main className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-2xl shadow-xl p-8 transition-all duration-300 hover:border-indigo-500">
        
//         {/* Header Section */}
//         <div className="text-center mb-8">
//             <h1 className="text-3xl font-extrabold text-white tracking-tight">Welcome Back</h1>
//             <p className="text-slate-400 text-sm mt-2">Log in to manage your system workflow orchestrator</p>
//         </div>

//         {/* Next.js Integrated Interactive Form */}
//         <form onSubmit={handleSubmit} className="space-y-6">
            
//             {/* Email Input Group */}
//             <div>
//                 <label htmlFor="email" className="block text-sm font-semibold text-slate-300 mb-2">
//                   Email Address
//                 </label>
//                 <input 
//                     type="email" 
//                     id="email" 
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="name@company.com" 
//                     required
//                     className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
//                 />
//             </div>

//             {/* Password Input Group */}
//             <div>
//                 <div className="flex justify-between items-center mb-2">
//                     <label htmlFor="password" className="text-sm font-semibold text-slate-300">
//                       Password
//                     </label>
//                     <a href="#" className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
//                       Forgot password?
//                     </a>
//                 </div>
//                 <input 
//                     type="password" 
//                     id="password" 
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     placeholder="••••••••" 
//                     required
//                     className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
//                 />
//             </div>

//             {/* Submit Button */}
//             <button 
//                 type="submit" 
//                 className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl py-3 shadow-lg shadow-indigo-600/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
//             >
//                 Sign In
//             </button>
//         </form>
//         {errorMessage && (
//             <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium rounded-xl text-center animate-pulse">
//                 {errorMessage}
//             </div>
//         )}

//         {/* Footer Link */}
//         <p className="text-center text-slate-400 text-xs mt-6">
//             Don&apos;t have an account?{' '}
//             <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
//               Contact an Administrator
//             </a>
//         </p>
//       </main>

//     </div>
//   );
// }
