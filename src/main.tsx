import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { captureCampaign } from './campaign.ts'

// Read the utm_* tags off the landing URL before anything else, so they are already stored
// by the time a visitor submits a form.
captureCampaign()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
