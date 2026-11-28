import React from 'react'
import ReactDOM from 'react-dom/client'
import axios from 'axios'
import App from './App.jsx'
import './index.css'

// Direct connection to FastAPI backend (bypasses Vite proxy to avoid sandbox EPERM)
if (window.location.port === '3000') {
  axios.defaults.baseURL = 'http://localhost:8000'
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
