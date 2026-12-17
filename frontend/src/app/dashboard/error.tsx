'use client';

import { useEffect } from "react";

export default function Error({error,reset}:
    {error: Error //& { digest?: string };
     reset: () => void })
{
  
  useEffect(()=>{},[error]);
  

  return (
    <main>
      <h1>Something went wrong!</h1>
      <p>We apologize for the inconvenience:{error.message}</p>
      <button onClick = {()=>reset()}>Try Again
      </button>
    </main>
  )
}
