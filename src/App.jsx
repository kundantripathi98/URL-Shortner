import { createBrowserRouter, RouterProvider } from "react-router"
import AppLayout from "./layouts/AppLayout"
import LandingPage from "./pages/LandingPage"
import Dashboard from "./pages/Dashboard"
import Link from "./pages/Link"
import Auth from "./pages/Auth"
import RedirectLink from "./pages/RedirectLink"
import UrlProvider from "./Context"
import ProtectedRoutes from "./components/ProtectedRoutes"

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
          element: <ProtectedRoutes><Dashboard/></ProtectedRoutes>
        },
        {
          path: "/auth",
          element: <Auth/>
        },
         {
          path: "/link/:id",
          element: <ProtectedRoutes><Link/></ProtectedRoutes>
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