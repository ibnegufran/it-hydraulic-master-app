import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {  createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/home/index.jsx'
import PriceFinder from './pages/PriceFinder/index.jsx'
import CreateOrder from './pages/orders/CreateOrder.jsx'
import FittingOrder from './pages/orders/FittingOrder.jsx'
import DailyReminder from './pages/dailyReminder/DailyReminder.jsx'

const router=createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {path: '/',element: <Home />},
      {path: '/prices',element: <PriceFinder />},
      { path: "/orders",element: <CreateOrder />},
      { path: "/orders/fitting",element: <FittingOrder />},
       { path: "/daily-reminder",element: <DailyReminder />},


      
 
    ]
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
