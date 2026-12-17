'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateTaskForm(){

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('low');
    const [error,setError] = useState('');
    const [loading,setLoading] = useState(false);

    const router = useRouter();

    async function handleSubmit(e:React.SubmitEvent){

     setLoading(true);
     setError("");

     try{
        const response = await fetch("/api/tasks",{
            method:"POST",
            headers:{"Content-Type": "application/json"},
            body: JSON.stringify({title,description,priority})
        });

        const data = await response.json();

        if(!response.ok){
            throw new Error(data.detail)
        }
        // Clear form after successful creation
        setTitle("");
        setDescription("");
        setPriority("medium");

        // Refresh Server Components
        router.refresh();

        }
     catch(error){
        setError(error instanceof Error? error.message:"Something went wrong");
     }
     finally{
        setLoading(false);
     }
    
    }

    return(
        <div>
        <h1>Create tasks</h1>
        <h2>Enter the task details to create a new task</h2>
        <form onSubmit ={handleSubmit}>
           <label htmlFor="title">Title:</label>
           <input type="text" id="title" name="title" value={title} onChange={(e)=>setTitle(e.target.value)}></input><br></br>
           <label htmlFor="description">Description:</label>
           <input type="text" id="description" name="description" value={description} onChange={(e)=>setDescription(e.target.value)}></input><br></br>
           <label htmlFor="priority">Priority:</label><br></br>
           <input type="radio" id="low" name="Priority" value="low"></input>
           <label htmlFor="low">Low</label>
           <input type="radio" id="medium" name="Priority" value="medium"></input>
           <label htmlFor="medium">medium</label>
           <input type="radio" id = "high" name= "Priority" value = "high"></input>
           <label htmlFor="high">high</label><br></br>
           <button type="submit" disabled={loading}>
            {loading?"Creating..":"Create Task"}</button>

        </form>
        </div>
    )

}
