import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import './index.css'
import App from './App.tsx'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js'

createRoot(document.getElementById('root')!).render(

  <BrowserRouter basename="/proyectChildren/">
    <React.StrictMode>
    <App />
    </React.StrictMode>
  </BrowserRouter >
)
