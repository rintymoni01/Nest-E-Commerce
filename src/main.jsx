
import './index.css'

import ReactDOM from "react-dom/client";
import { createBrowserRouter, Link } from "react-router";
import { RouterProvider } from "react-router/dom";

import Root from './Layout/Root';
import App from './App';
import Home from './Page/Home/Home';
import About from './Page/About/About';
import Contact from './Page/Contact/Contact';


const router = createBrowserRouter([
  {
   
   
   path:"/",
   element: <Root></Root>,
     children: [
      {
        path:"/"
        
      },
     {  
        index:true,
        element:<Home></Home>
     
      },
      {   path:"/about",
        element:<About></About>
      },
    
  
   {
    path: "/contact",
    element: <Contact></Contact>,
  }
   ],
   },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);
