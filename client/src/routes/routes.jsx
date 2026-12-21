import { createBrowserRouter, Navigate } from "react-router"
import Cadastro from "../pages/Cadastro/index.jsx"
import Login from "../pages/Login/index.jsx"
import Redefinir from "../pages/Redefinir/index.jsx"
import Senha from "../pages/Senha/index.jsx"

const router = createBrowserRouter([
      {
      path: "/",
      element: <Navigate to="/login" replace />
    },
  {
    path: "/cadastro",
    element: <Cadastro />
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/redefinir",
    element: <Redefinir />
  },
  {
    path: "/nova-senha/:key",
    element: <Senha />
  },
  {
    basename: "/New-Login"
  }
])

export default router
