import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Screens/Home/home.jsx'
import About from './Screens/About/About.jsx'
import Contact from './Screens/Contact/Contact.jsx'

const router = createBrowserRouter([
  {
    path:'/',
    element:<App/>,
    children:[{
      path:'/',
      element:<Home/>
    },
  {
      path:'/About',
      element:<About/>
    },
    {
      path: '/Contact',
      element: <Contact/>
    },
  ]
    

  }
])

createRoot(document.getElementById('root')).render(
 

 <RouterProvider router={router}/>
)
