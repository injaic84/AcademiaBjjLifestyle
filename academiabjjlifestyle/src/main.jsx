import React from 'react'
import ReactDOM from 'react-dom/client'
import{ RouterProvider, Route } from "react-router-dom";
import router from './config/router.jsx';


//CSS
import "../src/assets/css/global.css"

//Pages




ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
