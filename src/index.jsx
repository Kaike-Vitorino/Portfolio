import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import "./Assets/index.css"; // Importe o arquivo CSS diretamente
import { CursosContextProvider } from "./Context/CarrinhoContexto";

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CursosContextProvider>
      <App />
    </CursosContextProvider>
  </React.StrictMode>
);
