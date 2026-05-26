import React, { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, useNavigate } from 'react-router-dom';
import './index.css'
import App from './App.tsx'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js'

// Component to handle redirect from sessionStorage
const RedirectHandler = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check if we have a redirect path in sessionStorage
    const redirectPath = sessionStorage.getItem('spa_redirect');
    if (redirectPath) {
      // Remove the item from sessionStorage
      sessionStorage.removeItem('spa_redirect');
      // Navigate to the saved path
      navigate(redirectPath, { replace: true });
    }
  }, [navigate]);

  return null; // This component doesn't render anything
};

const AppWithRedirect = () => {
  return (
    <React.StrictMode>
      <RedirectHandler />
      <App />
    </React.StrictMode>
  );
};

createRoot(document.getElementById('root')!).render(
  <BrowserRouter basename="/proyectChildren/">
    <AppWithRedirect />
  </BrowserRouter>
)
