import React from 'react';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Products from './Products.jsx'
import Increments from './Increments.jsx'
import Clean from './Clean.jsx'
import Form from './Form.jsx';
import MultiForm from '../MultiForm.jsx';
import Validation from './Validation.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
     {/* <App />
  <Products/>
  <Increments/>
  <Clean />  */}
  {/* <Form/>
  <MultiForm/> */}
  <Validation/>
  </React.StrictMode>,
)
