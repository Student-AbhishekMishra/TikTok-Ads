export default function ErrorBanner({ message }) {
  if (!message) return null

  return (
    <div style={{
      background: "#ffd6d6",
      padding: "10px",
      marginBottom: "10px",
      borderRadius: "6px"
    }}>
      {message}
    </div>
  )
}
