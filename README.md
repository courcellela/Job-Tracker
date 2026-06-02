# CareerCanvas 🎨

> **AI-Powered Job Application Tracker with Industrial-Futuristic Design**

Transform job URLs into tailored resumes using AI. Track your applications with a stunning, high-end dashboard inspired by kprverse.com and prometheusfuels.com.

---

## ✨ Features

- 🔍 **Smart Job Scraping** - Jina Reader API extracts job details from any URL
- 🤖 **AI Resume Tailoring** - Llama 3 (via Groq) generates custom resumes matched to each role
- 📊 **Visual Tracking** - Beautiful glassmorphism dashboard with status badges
- 🎨 **Industrial-Futuristic UI** - Dark mode, grain textures, grid backgrounds, smooth animations
- ⚡ **Lightning Fast** - Next.js 14 with Server Actions and Groq's instant AI responses

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ installed ([Download here](https://nodejs.org/))
- **Supabase Account** (free tier) - [Sign up](https://supabase.com/)
- **Groq API Key** (free tier) - [Get key](https://console.groq.com/)

### Installation

1. **Install Dependencies**

```bash
cd "Job Tracker"
npm install
```

2. **Set Up Environment Variables**

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Groq API Configuration
GROQ_API_KEY=your-groq-api-key-here

# User Profile (Customize with your info)
USER_NAME=Your Full Name
USER_EMAIL=your.email@example.com
USER_PHONE=+1-234-567-8900
USER_SKILLS=JavaScript,TypeScript,React,Next.js,Python,SQL
USER_EXPERIENCE=5 years of full-stack development experience
```

3. **Set Up Supabase Database**

Go to your Supabase project → SQL Editor → Run this query:

```sql
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company TEXT NOT NULL,
  role TEXT NOT NULL,
  url TEXT,
  status TEXT DEFAULT 'Applied',
  resume_content TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable Row Level Security (optional for production)
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
```

4. **Run the Development Server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser 🎉

---

## 🎯 How to Use

### 1. Add a Job Application

1. Go to the home page
2. Paste a job URL (LinkedIn, Indeed, etc.)
3. Click "Generate Tailored Resume"
4. Wait for AI to scrape, analyze, and generate your custom resume
5. Application automatically saved to dashboard

### 2. View Your Applications

1. Click "View Dashboard" or navigate to `/dashboard`
2. See all your tracked applications in a beautiful grid
3. Click any card to view the full tailored resume
4. Copy resume or visit the original job posting

### 3. Update Application Status

Currently, all applications default to "Applied". To update status:
- Manually edit in Supabase dashboard
- Or extend the app with status update functionality (future feature)

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 14 (App Router) |
| **Styling** | Tailwind CSS |
| **Animations** | Framer Motion |
| **Database** | Supabase (PostgreSQL) |
| **AI Model** | Llama 3 (8B) via Groq Cloud |
| **Web Scraping** | Jina Reader API |
| **Language** | TypeScript |

---

## 🎨 Design Philosophy

**Industrial-Futuristic Aesthetic**

- **Color Palette**: Deep blacks (#0a0a0a), cyan glows (#00d4ff), purple accents (#a855f7)
- **Typography**: Inter (body), Orbitron (headings)
- **Effects**: Glassmorphism, grain textures, grid backgrounds, glow animations
- **Inspiration**: kprverse.com, prometheusfuels.com

---

## 📁 Project Structure

```
Job Tracker/
├── app/
│   ├── actions/
│   │   └── scrapeAndGenerate.ts    # Main server action
│   ├── api/
│   │   └── applications/route.ts   # API endpoint
│   ├── dashboard/
│   │   └── page.tsx                # Dashboard page
│   ├── globals.css                 # Global styles
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Landing page
├── components/
│   ├── InputNexus.tsx              # Job URL input
│   └── JobCard.tsx                 # Application card
├── lib/
│   ├── groq.ts                     # Groq SDK config
│   └── supabase.ts                 # Supabase client
├── .env.local                      # Environment variables
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🔧 Configuration

### Customizing User Profile

Edit `.env.local` to update your personal information used in resume generation:

```env
USER_NAME=Jane Smith
USER_EMAIL=jane.smith@example.com
USER_SKILLS=Python,Machine Learning,TensorFlow,AWS
USER_EXPERIENCE=7 years in AI/ML engineering
```

### Changing AI Model

In `app/actions/scrapeAndGenerate.ts`, you can switch Groq models:

```typescript
model: 'llama3-70b-8192',  // More powerful, slower
model: 'mixtral-8x7b-32768', // Good for longer contexts
```

---

## 🐛 Troubleshooting

### "Node.js not recognized"

**Solution**: Restart your terminal/PowerShell after installing Node.js to refresh PATH variables.

### "Failed to fetch applications"

**Causes**:
- Supabase URL/key incorrect in `.env.local`
- Database table not created
- Row Level Security blocking access

**Solution**: Check Supabase credentials and ensure the `applications` table exists.

### "Failed to scrape job description"

**Causes**:
- URL is behind a login wall
- Website blocks Jina Reader
- Invalid URL format

**Solution**: Try a different job posting or use public job boards (LinkedIn public posts, Indeed, etc.)

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com/)
3. Import your repository
4. Add environment variables in Vercel dashboard
5. Deploy!

### Environment Variables for Production

Make sure to add all `.env.local` variables to your hosting platform's environment settings.

---

## 📝 Future Enhancements

- [ ] Status update functionality (drag-and-drop)
- [ ] Email notifications for application deadlines
- [ ] Resume export to PDF
- [ ] Interview preparation AI assistant
- [ ] Analytics dashboard (application success rate)
- [ ] Chrome extension for one-click job saving

---

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

---

## 🙏 Acknowledgments

- **Jina AI** for the amazing Reader API
- **Groq** for lightning-fast LLM inference
- **Supabase** for the excellent PostgreSQL platform
- **kprverse.com** & **prometheusfuels.com** for design inspiration

---

**Built with ❤️ using Next.js, AI, and a lot of glassmorphism**
