import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { AuthContextProvider } from './context/AuthContext';
import { DBContextProvider } from './context/DataBaseContext';
import { CartContectProvider } from './context/CartContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AuthContextProvider>
      <DBContextProvider>
        <CartContectProvider>
          <React.StrictMode>
            <App />
          </React.StrictMode>
        </CartContectProvider>
      </DBContextProvider>
  </AuthContextProvider>
);