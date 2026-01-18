import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { OpenFeatureProvider, OpenFeature } from '@openfeature/react-sdk'
import { GoFeatureFlagWebProvider } from '@openfeature/go-feature-flag-web-provider'

const goFeatureFlagProvider = new GoFeatureFlagWebProvider({
  endpoint: 'http://localhost:1031',
  timeout: 1111,
  disableDataCollection: true,
})

OpenFeature.setProvider(goFeatureFlagProvider)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <OpenFeatureProvider>
      <App />
    </OpenFeatureProvider>
  </StrictMode>,
)
