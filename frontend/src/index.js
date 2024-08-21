import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { AuthContextProvider } from './context/AuthContext';
import { StorageContextProvider } from './context/StorageContext';
import { DBContextProvider } from './context/DataBaseContext';
import { CartContectProvider } from './context/CartContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AuthContextProvider>
    <StorageContextProvider>
      <DBContextProvider>
        <CartContectProvider>
          <React.StrictMode>
            <App />
          </React.StrictMode>
        </CartContectProvider>
      </DBContextProvider>
    </StorageContextProvider>
  </AuthContextProvider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals