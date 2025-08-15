import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Request from './pages/request/Request.jsx';
import RequestEdit from './pages/request-edit/RequestEdit.jsx';
import Home from './pages/home/Home.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
      children: [
        {
          index:true,
          element:<Home/>
        },
      {
        
        path: "requests",
        element: <Request/>,
      },
      {
        path: "requests/new",
        element: <RequestEdit />,
      },
    ],
  },

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
