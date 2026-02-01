import { useState, useCallback } from "react"
import { submitAd } from "../services/api"
import MusicSelector from "./MusicSelector"

export default function AdForm({ setGlobalError }) {
  const [campaign, setCampaign] = useState("")
  const [objective, setObjective] = useState("Traffic")
  const [text, setText] = useState("")
  const [cta, setCta] = useState("")
  const [musicOption, setMusicOption] = useState("")
  const [musicError, setMusicError] = useState("")

  const handleMusicChange = useCallback((value) => {
    setMusicOption(value)
  }, [])

  const handleMusicError = useCallback(
    (error) => {
      setMusicError(error)
      setGlobalError(error || "")
    },
    [setGlobalError]
  )

  const handleSubmit = async () => {
    setGlobalError("")

    if (campaign.trim().length < 3) {
      setGlobalError("Campaign name must be at least 3 characters")
      return
    }

    if (!text.trim()) {
      setGlobalError("Ad text is required")
      return
    }

    if (!cta.trim()) {
      setGlobalError("CTA is required")
      return
    }

    if (musicError) {
      setGlobalError(musicError)
      return
    }

    try {
      await submitAd(
        { campaign, objective, text, cta, musicOption },
        localStorage.getItem("tiktok_token")
      )
      alert("Ad created successfully")
    } catch (err) {
      if (err?.status === 403) {
        setGlobalError(
          "This feature is not available in your region. Please contact support."
        )
        return
      }

      setGlobalError(
        typeof err === "string"
          ? err
          : err?.message || "Something went wrong"
      )
    }
  }

  return (
    <div>
      <h3>Ad Details</h3>

      <input
        placeholder="Campaign Name"
        value={campaign}
        onChange={(e) => {
          const v = e.target.value
          setCampaign(v)
          if (v.trim().length >= 3) setGlobalError("")
        }}
      />

      <select
        value={objective}
        onChange={(e) => {
          setObjective(e.target.value)
          setGlobalError("")
        }}
      >
        <option value="Traffic">Traffic</option>
        <option value="Conversions">Conversions</option>
      </select>

      <input
        placeholder="Ad Text (max 100 chars)"
        maxLength={100}
        value={text}
        onChange={(e) => {
          const v = e.target.value
          setText(v)
          if (v.trim()) setGlobalError("")
        }}
      />

      <input
        placeholder="CTA"
        value={cta}
        onChange={(e) => {
          const v = e.target.value
          setCta(v)
          if (v.trim()) setGlobalError("")
        }}
      />

      <h3>Music Selection</h3>

      <MusicSelector
        objective={objective}
        onChange={handleMusicChange}
        setError={handleMusicError}
      />

      <button onClick={handleSubmit}>Submit Ad</button>
    </div>
  )
}
