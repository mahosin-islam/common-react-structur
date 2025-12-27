import { createBrowserRouter } from "react-router";
import Root from "../Root/Roote";
import Home from "../Componens/Home/Home";
import About from "../Componens/About/About";
 export const router =createBrowserRouter([
    {
        path: '/',
      
        element:<Root></Root>,
        children:[
            {
                path: '/',
                element: <Home></Home>
            },
            {
                path:'/Home',
                element:<Home></Home>
            },
            {
                path:'/About',
                element:<About></About>
            }
        ]
    }
])