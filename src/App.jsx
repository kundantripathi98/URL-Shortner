import { createBrowserRouter, RouterProvider } from "react-router"
import AppLayout from "./layouts/AppLayout"
import LandingPage from "./pages/LandingPage"
import Dashboard from "./pages/Dashboard"
import Link from "./pages/Link"
import Auth from "./pages/Auth"
import RedirectLink from "./pages/RedirectLink"
import UrlProvider from "./Context"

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
    <UrlProvider>
       <RouterProvider router={router}/>
    </UrlProvider>
  )
}

export default App