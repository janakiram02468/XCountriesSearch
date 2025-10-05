import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import CountriesSearch from './CountriesSearch.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CountriesSearch />
  </StrictMode>,
)
