export function validateMusicId(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === "invalid") {
        reject("Invalid Music ID")
      } else {
        resolve(true)
      }
    }, 700)
  })
}

export function submitAd(data, token) {
  return new Promise((resolve, reject) => {
    if (!token) {
      reject({
        status: 401,
        message: "Session expired. Please reconnect TikTok."
      })
      return
    }

    if (data.campaign?.toLowerCase().includes("geo")) {
      reject({
        status: 403,
         message: "TikTok Ads is not available in your region"
      })
      return
    }

    setTimeout(() => resolve("Success"), 1000)
  })
}
