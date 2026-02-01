import { useState } from "react"
import OAuthButton from "./components/OAuthButton"
import AdForm from "./components/AdForm"
import ErrorBanner from "./components/ErrorBanner"
import "./App.css"

function App() {
  const [connected, setConnected] = useState(false)
  const [error, setError] = useState("")

  return (
    <div className="app-container">
      <div className="card">
        <h2>TikTok Ads</h2>

        <ErrorBanner message={error} />

        {!connected ? (
          <OAuthButton
            onSuccess={() => setConnected(true)}
            onError={setError}
          />
        ) : (
          <AdForm setGlobalError={setError} />
        )}
      </div>
    </div>
  )
}

export default App
