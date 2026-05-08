// Main entery point

// Import React
import React from 'react'

// Import ReactDOM
import ReactDOM from 'react-dom/client'

// Import App
import App from './App'

// Import CSS
import './index.css'

// Create root and render

// Get root element
const root = ReactDOM.createRoot(document.getElementById('root'))

// Render App
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
