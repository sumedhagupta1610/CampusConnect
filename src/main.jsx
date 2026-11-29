import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import flagsmith from '@flagsmith/flagsmith'
import { FlagsmithProvider } from '@flagsmith/flagsmith/react'
import App from './App.jsx'
import './index.css'

let identity = localStorage.getItem('campusconnect_identity')

if (!identity) {
  identity = crypto.randomUUID()
  localStorage.setItem('campusconnect_identity', identity)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FlagsmithProvider
      flagsmith={flagsmith}
      options={{
        environmentID: import.meta.env.VITE_FLAGSMITH_ENVIRONMENT_KEY,
        identity,
        enableEvents: true,
      }}
    >
      <App />
    </FlagsmithProvider>
  </StrictMode>,
)