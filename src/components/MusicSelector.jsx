import { useState, useEffect, useRef } from "react"
import { validateMusicId } from "../services/api"

export default function MusicSelector({ objective, onChange, setError }) {
  const [option, setOption] = useState("existing")
  const [musicId, setMusicId] = useState("")
  const lastError = useRef("")

  useEffect(() => {
    onChange(option)

    let nextError = ""

    if (objective === "Conversions" && option === "none") {
      nextError = "Music is required for Conversions objective"
    }

    if (lastError.current !== nextError) {
      lastError.current = nextError
      setError(nextError)
    }
  }, [option, objective, onChange, setError])

  useEffect(() => {
    if (option !== "existing") {
      setError("")
      return
    }

    if (!musicId) {
      setError("")
      return
    }

    let cancelled = false

    const validate = async () => {
      try {
        await validateMusicId(musicId)
        if (!cancelled) setError("")
      } catch (err) {
        if (!cancelled) {
          setError(typeof err === "string" ? err : "Invalid Music ID")
        }
      }
    }

    validate()

    return () => {
      cancelled = true
    }
  }, [musicId, option, setError])

  return (
    <div>
      <select value={option} onChange={e => setOption(e.target.value)}>
        <option value="existing">Existing Music ID</option>
        <option value="upload">Upload Custom Music</option>

        
        <option value="none" disabled={objective === "Conversions"}>
          No Music
        </option>
      </select>

      {option === "existing" && (
        <input
          placeholder="Enter Music ID"
          value={musicId}
          onChange={e => setMusicId(e.target.value)}
        />
      )}
    </div>
  )
}
