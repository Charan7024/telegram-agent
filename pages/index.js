export default function Home() {
  return (
    <main style={{ fontFamily: "sans-serif", padding: "40px", maxWidth: "600px", margin: "0 auto" }}>
      <h1>🤖 .NET & DevOps Daily Agent</h1>
      <p>This agent automatically posts daily .NET news, DevOps trends, and Hyderabad job listings to Telegram every morning at 8 AM IST.</p>
      <hr />
      <h3>Status</h3>
      <p>✅ Agent is running</p>
      <p>⏰ Next run: Tomorrow 8:00 AM IST</p>
      <hr />
      <h3>Manual Trigger</h3>
      <p>To trigger manually, hit the API route with your CRON_SECRET:</p>
      <code>GET /api/cron/daily-digest</code>
    </main>
  )
}
