// ============================================
// .NET & DevOps Daily Agent for Telegram
// ============================================
// HOW IT WORKS:
// 1. Fetches latest .NET & DevOps news via Serper API (Google Search)
// 2. Fetches job listings in Hyderabad via Serper API
// 3. AI formats everything into a clean Telegram message
// 4. Sends to your Telegram channel
// Run this daily via Vercel Cron or any scheduler
// ============================================

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID; // your channel/group ID
const SERPER_API_KEY = process.env.SERPER_API_KEY;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// ── 1. Fetch News & Trends ──────────────────────────────────────────────────
async function fetchNews() {
  const queries = [
    ".NET developer news 2025",
    "DevOps trends Kubernetes Azure 2025",
  ];

  const results = [];

  for (const query of queries) {
    const res = await fetch("https://google.serper.dev/news", {
      method: "POST",
      headers: {
        "X-API-KEY": SERPER_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ q: query, num: 4, gl: "in" }),
    });
    const data = await res.json();
    if (data.news) results.push(...data.news.slice(0, 3));
  }

  return results.slice(0, 6); // top 6 news items
}

// ── 2. Fetch Jobs in Hyderabad ──────────────────────────────────────────────
async function fetchJobs() {
  const queries = [
    ".NET developer jobs Hyderabad 4 years experience",
    "DevOps engineer jobs Hyderabad 5 years experience",
  ];

  const results = [];

  for (const query of queries) {
    const res = await fetch("https://google.serper.dev/search", {
      method: "POST",
      headers: {
        "X-API-KEY": SERPER_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        q: query + " site:naukri.com OR site:linkedin.com OR site:indeed.com",
        num: 5,
        gl: "in",
        location: "Hyderabad, India",
      }),
    });
    const data = await res.json();
    if (data.organic) results.push(...data.organic.slice(0, 3));
  }

  return results.slice(0, 6);
}

// ── 3. AI formats everything into a nice Telegram message ───────────────────
async function formatWithAI(news, jobs) {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const prompt = `
You are formatting a daily digest for .NET and DevOps professionals in Hyderabad, India.

Today's date: ${today}

RAW NEWS DATA:
${JSON.stringify(news, null, 2)}

RAW JOB DATA:
${JSON.stringify(jobs, null, 2)}

Format this into a clean, engaging Telegram message. Use emojis. Keep it scannable.
Follow this exact structure:

🌅 Good Morning! .NET & DevOps Daily — [Date]

━━━━━━━━━━━━━━━━━━━━
📰 TOP NEWS & TRENDS
━━━━━━━━━━━━━━━━━━━━
• [news item 1 - one line summary]
• [news item 2 - one line summary]
• [news item 3 - one line summary]
• [news item 4 - one line summary]

━━━━━━━━━━━━━━━━━━━━
💼 JOBS IN HYDERABAD
(4-5 Years Experience)
━━━━━━━━━━━━━━━━━━━━
1. [Job Title] — [Company if available]
   🔗 [link]

2. [Job Title] — [Company if available]
   🔗 [link]

3. [Job Title] — [Company if available]
   🔗 [link]

(continue for all jobs found, max 6)

━━━━━━━━━━━━━━━━━━━━
💡 TIP OF THE DAY
━━━━━━━━━━━━━━━━━━━━
[Write one genuinely useful .NET or DevOps tip - something practical, 2-3 sentences]

#DotNet #DevOps #HyderabadJobs #Jobs

Rules:
- Keep news items to ONE line each
- Include actual links for jobs
- Make the tip genuinely useful, not generic
- Keep total message under 4000 characters (Telegram limit)
- Don't add any extra commentary, just the formatted message
`;

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1500,
    }),
  });

  const data = await res.json();
  return data.choices[0].message.content;
}

// ── 4. Send to Telegram ─────────────────────────────────────────────────────
async function sendToTelegram(message) {
  const res = await fetch(
    `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: "HTML",
        disable_web_page_preview: false,
      }),
    }
  );

  const data = await res.json();
  if (!data.ok) {
    throw new Error(`Telegram error: ${data.description}`);
  }
  return data;
}

// ── 5. Main Agent Function ──────────────────────────────────────────────────
async function runAgent() {
  console.log("🤖 Agent starting...");

  try {
    console.log("📰 Fetching news...");
    const news = await fetchNews();
    console.log(`✅ Got ${news.length} news items`);

    console.log("💼 Fetching jobs...");
    const jobs = await fetchJobs();
    console.log(`✅ Got ${jobs.length} job listings`);

    console.log("🤖 AI formatting message...");
    const message = await formatWithAI(news, jobs);
    console.log("✅ Message formatted");

    console.log("📤 Sending to Telegram...");
    await sendToTelegram(message);
    console.log("✅ Sent successfully!");

    return { success: true, message: "Daily digest sent!" };
  } catch (error) {
    console.error("❌ Agent failed:", error);
    throw error;
  }
}

// Export for use as API route or run directly
module.exports = { runAgent };

// Run directly if called as script
if (require.main === module) {
  runAgent().then(console.log).catch(console.error);
}
