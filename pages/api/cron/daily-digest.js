// pages/api/cron/daily-digest.js
// ============================================
// This is the Vercel API route that runs daily
// Vercel Cron will hit this endpoint every morning at 8 AM IST
// ============================================

const { runAgent } = require("../../../agent");

export default async function handler(req, res) {
  // Security: only allow Vercel Cron or your own calls
  const authHeader = req.headers.authorization;
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const result = await runAgent();
    return res.status(200).json(result);
  } catch (error) {
    console.error("Cron job failed:", error);
    return res.status(500).json({ error: error.message });
  }
}
