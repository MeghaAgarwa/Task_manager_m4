export default function LoadingPage() {
  
  return (
    <main>
      <h1>Loading tasks...</h1>
      <p>Please wait while we fetch your tasks.</p>
    </main>
  )
}

// while using loading.tsx - 
// Next js automatically creates a Suspense boundary around the page and uses loading.tsx as fallback
// Suspense need not be used if no content of that page need to displayed before the loading is completed
// Else if we want "loading.." only to be displayed in a particular part of the page - use Suspense tags