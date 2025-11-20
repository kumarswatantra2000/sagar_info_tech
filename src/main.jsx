import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Router, RouterProvider } from 'react-router'
import router from './Router.jsx'
import Layout from './Layout.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}>
      <Layout/>
    </RouterProvider>  
  </StrictMode>,
)




