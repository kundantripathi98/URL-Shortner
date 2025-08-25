import { Button } from "@/components/ui/button"
import { createBrowserRouter, RouterProvider } from "react-router"
import AppLayout from "./layouts/AppLayout"
import LandingPage from "./pages/LandingPage"
import Dashboard from "./pages/Dashboard"
import Link from "./pages/Link"
import Auth from "./pages/Auth"
import RedirectLink from "./pages/RedirectLink"

function App() {

  const router = createBrowserRouter([
    {
      element: <AppLayout/>,
      children: [
        {
          path: "/",
          element: <LandingPage/>
        },
        {
          path: "/dashboard",
          element: <Dashboard/>
        },
        {
          path: "/auth",
          element: <Auth/>
        },
         {
          path: "/link/:id",
          element: <Link/>
        },
         {
          path: "/:id",
          element: <RedirectLink/>
        },
      ]
    }
  ])
  return (
    <RouterProvider router={router}/>
  )
}

export default App