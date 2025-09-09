import React from 'react'
import ReactDOM from 'react-dom/client'

// Components
import App from './App'
import APIContextProvider from './context/APIContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <APIContextProvider>
    <App />
  </APIContextProvider>
)