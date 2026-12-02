import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './app.css'
import FrontPage from "./components/FrontPage.tsx";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FrontPage />
  </StrictMode>,
)
