import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App'; // Code chuẩn là không cần đuôi .js

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
