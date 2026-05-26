import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './i18n/i18n.js'
import { seedMedicinesIfEmpty } from './api/seedData.js'

seedMedicinesIfEmpty()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)