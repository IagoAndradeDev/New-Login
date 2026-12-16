import {createBrowserRouter} from "react-router"
import Cadastro from "../pages/Cadastro/index.jsx"
import Login from "../pages/Login/index.jsx"


const router = createBrowserRouter([
    {
        path: '/cadastro',
        element: <Cadastro />
    },
    {
        path: '/login',
        element: <Login />
    }
])


export default router