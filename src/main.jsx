import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'

import '@/global.css'
import { applyTheme, getTheme } from '@/utils/settings.js'
import Start from '@/pages/Start.jsx'
import Home from '@/pages/Home.jsx'
import NotFoundPage from '@/pages/NotFoundPage.jsx'
import Task from '@/pages/Task.jsx'
import Lernen from '@/pages/Lernen.jsx'
import Ueben from '@/pages/Ueben.jsx'
import Lernstatistiken from '@/pages/Lernstatistiken.jsx'
import Einstellungen from '@/pages/Einstellungen.jsx'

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
        path: '/lernen',
        element: <Lernen />
    },
    {
        path: '/ueben',
        element: <Ueben />
    },
    {
        path: '/statistiken',
        element: <Lernstatistiken />
    },
    {
        path: '/einstellungen',
        element: <Einstellungen />
    },
    {
        path: '*',
        element: <NotFoundPage />
    }
]);

// Gespeichertes Farbschema (hell/dunkel) anwenden, bevor die App rendert.
applyTheme(getTheme());

createRoot(document.getElementById('root')).render(
    <StrictMode>
      <RouterProvider router={router}/>
      {/* Vercel Web Analytics – zählt Seitenaufrufe/Besucher (inkl. Routenwechsel der SPA). */}
      <Analytics />
    </StrictMode>
)
