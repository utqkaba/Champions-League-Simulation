import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import TurknetApp from './TurknetApp'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode><TurknetApp /></StrictMode>,
)
