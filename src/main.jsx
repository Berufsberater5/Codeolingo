import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import './global.css'
import Start from "./pages/Start.jsx";
import Home from "./pages/Home.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import Task from "./pages/Task.jsx";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Start />,
    },
    {
        path: '/home',
        element: <Home />
    },
    {
        path: '/task',
        element: <Task/>
    },
    {
        path: '*',
        element: <NotFoundPage />
    }
]);

createRoot(document.getElementById('root')).render(
    <StrictMode>
      <RouterProvider router={router}/>
    </StrictMode>
)
