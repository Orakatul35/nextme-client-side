import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router-dom';
import router from './Routes/Routes.jsx';

import AuthProvider from './Provider/Provider';
import { Toaster } from 'react-hot-toast';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      {/* Add Toaster here once in the app */}
      <Toaster />
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
