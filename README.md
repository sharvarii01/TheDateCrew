# 💖 The Date Crew — Matrimonial CRM Dashboard

🚀 **Live Demo**: [the-date-crew.vercel.app](https://the-date-crew.vercel.app)

A premium, state-of-the-art Matchmaker CRM built for **The Date Crew** matrimonial agency. This application enables matchmakers to seamlessly manage customer pipelines, calculate compatibilities using a tailored matching engine, generate AI-powered profiles/insights, and orchestrate client matches.

## ✨ Features

- **Dynamic Analytics Dashboard**: Rich visualizations showing total clients, active pipelines, success trends, gender distribution, and recent activity logs.
- **Client Pipeline Management**: Interactive customer cards categorizing leads into stages (New Lead, Verification Pending, Profile Verified, Active Search, Matched, Married).
- **Matchmaking Engine**: Rich compatibility scoring engine calculating alignments based on height, languages, diet, religion/caste, profession, relocation choices, and more.
- **AI Insights & Icebreakers**: Automated integration with Groq LLM to draft personalized matchmaking emails and relationship briefs.
- **Activity Feed & Notes**: Detailed log histories and consulting notes (both manual and AI-generated) for every profile.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Database ORM**: [Prisma](https://www.prisma.io/)
- **Database**: [MongoDB Atlas](https://www.mongodb.com/atlas)
- **Styling**: Vanilla CSS with Tailwind CSS utilities
- **State Management**: [Zustand](https://zustand.github.io/zustand/)
- **Charts & Motion**: [Recharts](https://recharts.org/) & [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Local Setup & Development

### 1. Prerequisites
- Node.js (v18.x or later)
- MongoDB database (local or Atlas cluster)

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory:
```env
DATABASE_URL="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority"
GROQ_API_KEY="your-groq-api-key"
GROQ_MODEL="llama-3.3-70b-versatile" # Optional fallback
```

### 4. Database Setup & Seeding
Generate the Prisma client and seed the MongoDB database with mock customer profiles:
```bash
# Generate Prisma Client
npx prisma generate

# Seed database
npx prisma db seed
```

### 5. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 🌐 Vercel Production Deployment

To host this project on Vercel, make sure to add the environment variables in your Vercel Project Settings:
1. `DATABASE_URL`
2. `GROQ_API_KEY`
3. `GROQ_MODEL`

### ⚠️ Important: MongoDB Connection Issue (IP Whitelisting)
By default, MongoDB Atlas blocks connection attempts from Vercel's serverless functions because they run on dynamic IP addresses. If you encounter database connection timeout errors (500 Internal Server Error) on your deployed app:

1. Go to your **MongoDB Atlas Dashboard**.
2. Select **Network Access** under *Security* in the left sidebar.
3. Click **Add IP Address**.
4. Choose **Allow Access from Anywhere** (adds `0.0.0.0/0`).
5. Confirm and wait 1 minute for the cluster firewall to update.
