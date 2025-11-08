import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root";
import Home from "../components/Home/Home";
import Login from "../components/Login/Login";
import Register from "../components/Register/Register";
import AllProducts from "../components/AllProducts/AllProducts";
import PrivateRoute from "../components/PrivateRoute/PrivateRoute";
import Mybids from "../components/MyBids/Mybids";
import MyProducts from "../components/MyProducts/MyProducts";
import ProductDetails from "../components/ProductDetails/ProductDetails";

export const router = createBrowserRouter([
    {
        path:'/',
        element:<Root></Root>,
        children:[
            {
                index: true,
                element:<Home></Home>
            },
            {
                path:'/login',
                element:<Login></Login>
            },
            {
                path:'/register',
                element:<Register></Register>
            },
            {
                path:'/allProducts',
                element:<AllProducts></AllProducts>
            },
            {
                path:'/myBids',
                element: <PrivateRoute><Mybids></Mybids></PrivateRoute>
            },
            {
                path:'/myProducts',
                element:<PrivateRoute><MyProducts></MyProducts></PrivateRoute>
            },
            {
                path:'/productDetails/:id',
                 loader: ({params}) => fetch(`http://localhost:5000/products/${params.id}`),
                element:<PrivateRoute><ProductDetails></ProductDetails></PrivateRoute>
               
            }
        ]
    }
])