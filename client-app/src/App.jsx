import './App.css'
import { useEffect } from 'react'
import { useBooleanFlagValue, OpenFeature } from '@openfeature/react-sdk'

function App() {

  useEffect(() => {
    OpenFeature.setContext({ targetingKey: '123testguy' })
  }, [])

  const featureFlagEnabled = useBooleanFlagValue('feature-flag-1', false)
  
  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h1>My first feature flag test!</h1>

      {featureFlagEnabled ? (
        <div style={{ backgroundColor: '#6eb17dff', padding: '20px', borderRadius: '10px' }}>
          <h2>✨ New fine feature is on FIRE! ✨</h2>
          <p>You see this because backend said "true".</p>
        </div>
      ) : (
        <div style={{ backgroundColor: '#a56066ff', padding: '20px', borderRadius: '10px' }}>
          <h2>No active features right now!</h2>
          <p>You see this in case flag is "false".</p>
        </div>
      )}
    </div>
  )
}

export default App