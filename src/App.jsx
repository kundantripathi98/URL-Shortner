import { Button } from "@/components/ui/button"
import { createBrowserRouter } from "react-router"
import AppLayout from "./layouts/AppLayout"

function App() {

  const router = createBrowserRouter([
    {
      element: <AppLayout/>,
      children: [{
        path: "/",
        element: 
      }]
    }
  ])
  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <button>hello 🖱 </button>
      <Button className="bg-amber-400">Click me</Button>
    </div>
  )
}

export default App