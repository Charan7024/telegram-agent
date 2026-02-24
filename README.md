# 🤖 .NET & DevOps Daily Agent for Telegram

Fully autonomous agent that posts daily .NET news, DevOps trends, and Hyderabad job listings to your Telegram channel — every morning at 8 AM IST automatically.

---

## ⚡ Setup in 15 Minutes

### Step 1: Create Your Telegram Bot
1. Open Telegram → Search **@BotFather**
2. Send `/newbot`
3. Give it a name: `DotNet DevOps Hyderabad`
4. Give it a username: `dotnet_devops_hyd_bot`
5. Copy the **Bot Token** it gives you

### Step 2: Create Your Telegram Channel
1. Create a new Telegram Channel (e.g. ".NET & DevOps Hyderabad Jobs")
2. Add your bot as an **Administrator** of the channel
3. Get the Channel ID:
   - Forward any message from your channel to **@userinfobot**
   - It will show you the numeric ID (like `-1001234567890`)

### Step 3: Get API Keys (both free)
- **Serper API**: Sign up at https://serper.dev → Free tier = 2,500 searches/month ✅
- **OpenAI API**: Get key at https://platform.openai.com/api-keys → costs ~₹0.08 per day ✅

### Step 4: Deploy to Vercel
```bash
# Clone / create new Next.js project
npx create-next-app@latest telegram-agent
cd telegram-agent

# Copy the agent files into your project

# Install dependencies (none needed! uses fetch API built-in)

# Deploy
vercel deploy
```

### Step 5: Add Environment Variables in Vercel
Go to your Vercel project → **Settings** → **Environment Variables** → Add:
```
TELEGRAM_BOT_TOKEN = your_token
TELEGRAM_CHAT_ID   = your_channel_id  
SERPER_API_KEY     = your_key
OPENAI_API_KEY     = your_key
CRON_SECRET        = any_random_string
```

### Step 6: Done! 🎉
Your agent will now post every morning at **8:00 AM IST** automatically.

---

## 🧪 Test It Manually

Hit this URL in your browser (replace with your values):
```
https://your-app.vercel.app/api/cron/daily-digest
```
With header: `Authorization: Bearer your_cron_secret`

Or use this curl command:
```bash
curl -X GET \
  https://your-app.vercel.app/api/cron/daily-digest \
  -H "Authorization: Bearer your_cron_secret"
```

---

## 📁 File Structure
```
telegram-agent/
├── agent.js                        ← Main agent logic
├── pages/
│   └── api/
│       └── cron/
│           └── daily-digest.js     ← API route (triggered by cron)
├── vercel.json                     ← Cron schedule (8 AM IST daily)
├── .env.example                    ← Copy to .env.local and fill values
└── README.md
```

---

## 💰 Cost Breakdown
| Service | Cost |
|---------|------|
| Vercel | Free tier |
| Serper API | Free (2500 searches/month) |
| OpenAI gpt-4o-mini | ~₹0.08/day = ₹2.5/month |
| Telegram | Free |
| **Total** | **~₹3/month** |

---

## 🚀 Monetize This
Once you have 500+ subscribers in your channel:
- Charge companies ₹5,000-15,000 to feature their job posting
- Add a "Premium" tier with personalized job alerts via DM
- Sell the agent setup as a service to other communities
