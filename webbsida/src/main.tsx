import { createRoot } from 'react-dom/client'
import './index.css'
import './app.css'
import FrontPage from "./FrontPage.tsx";

createRoot(document.getElementById('root')!).render(
    <FrontPage />
)
