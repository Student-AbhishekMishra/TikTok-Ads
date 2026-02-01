import { connectTikTok } from "../services/oauth"

export default function OAuthButton({ onSuccess, onError }) {
  const handleConnect = async () => {
    try {
      const data = await connectTikTok()
      localStorage.setItem("tiktok_token", data.access_token)
      onSuccess()
    } catch (err) {
      onError(err?.message || "Failed to connect TikTok Ads account")
    }
  }

  return <button onClick={handleConnect}>Connect TikTok Ads Account</button>
}
