import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Product from './pages/Product.jsx';
import Users from './pages/Users.jsx';
import Posts from './pages/Posts.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    children: [
      {
        path: "Product",
        element: <Product/>,
      },
      {
        path: "Users",
        element: <Users/>,
      },
      {
        path: "Posts",
        element: <Posts/>
      },
    ]
  },


]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
        <RouterProvider router={router}/>
  </StrictMode>,
)
