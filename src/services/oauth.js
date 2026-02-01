export function connectTikTok() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        access_token: "mock_tiktok_access_token",
        expires_in: 3600
      })
    }, 1000)
  })
}

