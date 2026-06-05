# 💖 The Date Crew — Matchmaker Pro

🚀 **Live Demo**: [the-date-crew.vercel.app](https://the-date-crew.vercel.app)

An elite, database-connected matrimonial CRM built for **The Date Crew** matchmaking agency. This application enables senior consultants to manage client profiles, compute complex compatibility scores, and leverage AI to draft personalized introductions.

---

## 🚀 Features at a Glance

### 1. Matchmaker Dashboard
- **Key Metrics**: Real-time tracking of Total Clients, Active Pipelines, Conversion Rates, and Pending Reviews.
- **Visual Analytics**: Interactive charts showing matching trends, journey funnel stages, top city distributions, and gender split.
- **Activity Log Feed**: Chronological feed logging state changes and matchmaker actions.

### 2. Client Portfolio Directory
- **Advanced Filtering**: Categorized lead list (Leads, Pending, Active, Matched, Married).
- **Profile Search**: Instant client lookup by name, city, caste, or profession.

### 3. Deep Profile Management & AI Briefs
- **Interactive Profiles**: Full viewing of education, career (LPA), family background, and lifestyle choices.
- **Matchmaker Consulting Notes**: Chronological notes containing AI summary logs and manual consult inputs.

---

## 🧮 Advanced Matchmaking Algorithms

The matching engine calculates compatibility based on a normalized **100-point system** across six core axes:

### Scoring Logic Breakdown

The maximum compatibility score is distributed as follows:
- 🕋 **Values Alignment (Max 20 pts)**: +12 pts for matching religion; +8 pts for matching caste (or +5 pts if caste is open/compatible).
- 🍷 **Lifestyle Choices (Max 20 pts)**: Max +8 pts for diet similarity; max +6 pts for drinking habit alignment; max +6 pts for smoking habit alignment.
- 👨‍👩‍👧‍👦 **Family Planning (Max 15 pts)**: +8 pts for matching child-rearing goals; +7 pts for background compatibility.
- 💼 **Career & Income (Max 15 pts)**: Max +8 pts for comparable income streams (LPA); +7 pts for working in matching industries.
- 📍 **Location & Relocation (Max 15 pts)**: +15 pts if residing in the same city; max +11 pts if open to relocation or preferring each other's location.
- 🗣️ **Language Overlap (Max 15 pts)**: +15 pts for 2+ overlapping native languages; +10 pts for 1 shared native language.

#### When matching a Male Customer with a Female Candidate:
- **Height Matching**: Traditional Indian matrimonial preferences are evaluated (if the Female candidate is taller than the Male customer, a note is flagged under "Concerns").
- **Same-Gender Penalty**: If the genders match, the final compatibility score is restricted to a maximum of 30% of the computed value.

#### When matching a Female Customer with a Male Candidate:
- **Height Matching**: If the Female customer is taller than the Male candidate, the engine flags a traditional preference warning under "Concerns".
- **Same-Gender Penalty**: Same as above, ensuring correct heterosexual matching constraints.

### Scoring Output
Every calculated pair outputs:
1. **Compatibility Score**: Normalized percentage (0 - 100%).
2. **Key Strengths**: Specific points of alignment (e.g. "Both want kids", "Highly compatible income").
3. **Key Concerns**: Clear flags for matchmaker review (e.g. "Long distance", "Height difference").

---

## 🤖 How AI is Used Properly

AI is integrated as a co-pilot for the Matchmaker, rather than automating the match itself.
1. **LLM Connection**: Integrates with Groq API (`llama-3.3-70b-versatile`) to read structured compatibility profiles.
2. **Consultant Briefs**: Automatically generates a 3-sentence relationship summary detailing background and preference overlaps.
3. **Icebreakers**: Recommends warm, tailored talking points based on their shared industries or dietary habits.
4. **Draft Introductions**: Pre-populates a premium, personal introduction email written from the perspective of the senior matchmaker.
5. **Fallback Safety**: If no API key is set, a robust local matching engine generates simulated, context-aware reports instantly.

---

## 🎨 Premium UI/UX & Design System

- **Curated Theme**: Professional light theme using warm purple gradients and dark borders for high readability.
- **Glassmorphism**: Soft background blurs and border highlights on analytics panels.
- **Micro-Animations**: Powered by Framer Motion for sidebars, cards, and interactive modal transitions.

---

## 🛠️ Tech Stack

- **Core**: Next.js 15 (React 19, TypeScript)
- **Database ORM**: Prisma Client
- **Database engine**: MongoDB Atlas
- **Charts**: Recharts
- **State management**: Zustand

---

## 🚀 Getting Started

### 1. Setup Environment Variables
Create a `.env` file in the root directory:
```env
DATABASE_URL="mongodb+srv://..."
GROQ_API_KEY="gsk_..."
GROQ_MODEL="llama-3.3-70b-versatile"
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Generate Client & Seed Data
```bash
npx prisma generate
npx prisma db seed
```

### 4. Run Locally
```bash
npm run dev
```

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

