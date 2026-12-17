import React, { Suspense } from "react";
import { cookies } from 'next/headers';
import { redirect } from "next/navigation";
import LoadingPage from "./loading";
import Link from "next/link";

type Task = {
  id: number;
  title: string;
  description: string;
  is_completed: boolean;
  priority: string;
  created_at: Date;
  owner_id: number
}

type TaskResponse = {
  items: Task[];
  total: number;
  page: number;
  size: number;
  pages: number;
};

async function getTasks(): Promise<TaskResponse> { // by defualt async function returns a promise
  
  // Get token from HttpOnly cookie
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if(!token){
    redirect("/login")
      }

  //await new Promise((resolve)=> setTimeout(resolve, 5000)); // Simulate a delay for suspense fallback
  
  const response = await fetch('http://localhost:8000/tasks/',{ //Unlike browser fetch(), server-side fetch() does not automatically resolve relative URLs against your website’s origin. that's why we give full url here
    headers:{
      'Authorization': `Bearer ${token}`
    }
  });

  if(response.status === 401){
    redirect("/login")
  }
  
  if (!response.ok) {
    throw new Error(`Failed to fetch tasks: ${response.status}: ${response.statusText}`);
  }
      
  const data:TaskResponse = await response.json();
  return data;
}

async function Dashboard() {

  const data = await getTasks();
  const tasks = data.items;
  const pendingTasks = tasks.filter((task) => !task.is_completed);
  const completedTasks = tasks.filter((task) => task.is_completed);



  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        Welcome to  Task Manager
      </h1>
      <div className="my-6 space-y-2">
        <p>Total Tasks: {data.total}</p>
  
        <p>Pending Tasks: {pendingTasks.length}</p>
        <p>Completed Tasks: {completedTasks.length}</p>
      <h2 className="mb-4 text-xl font-semibold">Your Tasks</h2> 
        {tasks.map((task) =>(
            <li key = {task.id}> Title: {task.title} 
            <p>Detail: {task.description}</p> 
            <p>Priority: {task.priority}</p>
            <p>Status: {task.is_completed?"Completed":"Pending"}</p>
            </li>
          ))}
      <Link href="/dashboard/tasks/create">
      Go to Create Task</Link>
      </div>
      
      
    </main>
  );

}

export default async function DashboardPage() {

  return (

    <main>
        <h1>Dashboard</h1>
        <Suspense fallback={<LoadingPage />}> 
        <Dashboard />
        </Suspense>
    </main>
  
  )
} 
// when cacheComponents: true, 
// every async/dynamic piece of a route must either be cached with 'use cache' (to become part of the static shell) 
// or wrapped in <Suspense> (to stream at runtime).


//we can also put this component in a separate file loading.tsx parallel to page.tsx and import it
 







// 'use client';

// import React, { useState, useEffect } from 'react';



// export default function DashboardPage() {
//   const [userRole, setUserRole] = useState<string | null>('user');
//   const [tasks, setTasks] = useState<Task[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [networkError, setNetworkError] = useState<string | null>(null);

//   useEffect(() => {
//     // 1. Decode token and read custom user authorization claims
//     const token = localStorage.getItem('auth_token');
//     if (token) {
//       try {
//         const payload = JSON.parse(atob(token.split('.')[1]));
//         if (payload.role) setUserRole(payload.role.toLowerCase());
//       } catch (e) {
//         console.error('Error parsing token payload:', e);
//       }
//     }

//     // 2. Fetch live data across the docker bridge from port 8000
//     const fetchLiveTasks = async () => {
//       try {
//         setLoading(true);
//         const response = await fetch('http://localhost:8000/tasks/', {
//           method: 'GET',
//           headers: {
//             // Securely handshake our stored identity string with FastAPI
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json',
//           },
//         });

//         if (!response.ok) {
//           throw new Error(`Server returned error status: ${response.status}`);
//         }

//         const data = await response.json();
//         console.log("What is Fastapi sending: ",data);
//         // Map backend strings cleanly into React array positions
//         if (data && data.items) {
//             setTasks(data.items); // 👈 Pull out only the array of 3 tasks
//         } else if (Array.isArray(data)) {
//             setTasks(data);       // Fallback variant if it's already a raw array
//         } else {
//             setTasks([]);        // Fallback safety empty list
//         }
//       } catch (err: any) {
//         setNetworkError(err.message || 'Failed to sync with local data stream.');
//       } finally {
//         setLoading(false);
//       }
      
//     };

//     fetchLiveTasks();
//   }, []);

//   return (
//     <div className="bg-slate-900 min-h-screen w-full text-slate-100 flex flex-col">
      
//       {/* Navigation Header */}
//       <header className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex justify-between items-center shadow-md">
//         <div className="flex items-center gap-3">
//           <div className="h-3 w-3 bg-emerald-500 rounded-full animate-pulse" />
//           <h1 className="text-xl font-bold tracking-tight text-white">System Workflow Orchestrator</h1>
//         </div>
//         <div className="flex items-center gap-4">
//           <div className="text-right">
//             <p className="text-xs text-slate-400">Security Clearance</p>
//             <p className="text-sm font-semibold uppercase text-indigo-400 tracking-wider">{userRole}</p>
//           </div>
//           <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-white">
//             MA
//           </div>
//         </div>
//       </header>

//       {/* Main Workspace Frame */}
//       <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
        
//         {/* Conditional Role-Based Banner Alert */}
//         {userRole === 'admin' ? (
//           <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium rounded-xl shadow-sm">
//             🛡️ <strong>Administrative Mode Active:</strong> You possess master write permissions across FastAPI and NestJS scopes.
//           </div>
//         ) : (
//           <div className="mb-6 p-4 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium rounded-xl shadow-sm">
//             👁️ <strong>Read-Only Mode:</strong> Elevate your credentials via FastAPI documentation matrix to mutate task states.
//           </div>
//         )}

//         {/* Network State Handling Overlays */}
//         {loading && (
//           <div className="text-center py-12 text-slate-400 text-sm animate-pulse">
//             🔄 Streaming active tasks from database architecture container...
//           </div>
//         )}

//         {networkError && (
//           <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl text-center">
//             ⚠️ <strong>Network Desync:</strong> {networkError}
//           </div>
//         )}

//         {/* 3-Column Kanban Layout Grid via Tailwind */}
//         {!loading && (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {(['Backlog', 'In Progress', 'Done'] as const).map((col) => (
//               <div 
//                 key={col} 
//                 className="bg-slate-800 border border-slate-700 p-4 rounded-2xl flex flex-col min-h-[500px] shadow-lg"
//               >
//                 {/* Column Headers */}
//                 <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-700/50">
//                   <h3 className="font-bold text-white tracking-wide">{col}</h3>
//                   <span className="text-xs font-semibold bg-slate-900 border border-slate-700 px-2.5 py-0.5 rounded-full text-slate-400">
//                     {Array.isArray(tasks) ? tasks.filter(t => t.category?.toLowerCase() === col.toLowerCase()).length:0}
//                   </span>
//                 </div>

//                 {/* Filtered Task Stack rendering from API */}
//                 <div className="space-y-3 flex-1 overflow-y-auto">
//                   {Array.isArray(tasks) ? tasks.filter(t => t.category?.toLowerCase() === col.toLowerCase()).map((task) => (
//                     <div 
//                       key={task.id} 
//                       className="p-4 bg-slate-900 border border-slate-700 rounded-xl transition-all duration-200 hover:border-indigo-500/50 group"
//                     >
//                       <h4 className="font-semibold text-white group-hover:text-indigo-400 transition-colors text-sm mb-1">
//                         {task.title}
//                       </h4>
//                       <p className="text-xs text-slate-400 leading-relaxed">
//                         {task.description}
//                       </p>
//                     </div>
//                   )):0}
                  
//                   {Array.isArray(tasks) ? tasks.filter(t => t.category?.toLowerCase() === col.toLowerCase()).length === 0 && (
//                     <p className="text-xs text-center text-slate-600 py-8 italic border border-dashed border-slate-700/50 rounded-xl">Empty column</p>
//                   ):0}
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//       </main>
//     </div>
//   );
// }
