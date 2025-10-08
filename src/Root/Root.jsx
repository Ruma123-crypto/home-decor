import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home";
import Products from "../Pages/Products/Products";
import Wishlist from "../Wishlist/Wishlist";
import Erropage from "../Pages/Erropage/Erropage";
import Layout from "../Layout/Layout";
import ProductDetails from "../Components/ProductDetails/ProductDetails";
export const router = createBrowserRouter([
  {
    path: "/",
    Component:Layout,
    errorElement:<Erropage></Erropage>,
    hydrateFallbackElement:<h3>Loading...</h3>,
    children:[
        {
            index:true,
            Component:Home
        },
        {
            path:'/products',
            Component:Products
        },
        {
            path:'/wishlist',
            Component:Wishlist
        },
        {
          path:'/products/:id',
          Component:ProductDetails
        }
    ]
  },
 
]);