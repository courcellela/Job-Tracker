# SETUP INSTRUCTIONS

## Step 1: Restart Your Terminal

Since you just installed Node.js, you need to restart your terminal/PowerShell for the PATH environment variable to update.

**Close this terminal and open a new one**, then navigate back to the project:

```powershell
cd "c:\Users\courc\Downloads\VisualCodeTest\Job Tracker"
```

## Step 2: Verify Node.js Installation

```powershell
node --version
npm --version
```

You should see version numbers (e.g., v20.x.x and 10.x.x).

## Step 3: Install Dependencies

```powershell
npm install
```

This will install all required packages (Next.js, React, Tailwind, Framer Motion, Supabase, Groq SDK).

## Step 4: Set Up Supabase

1. Go to [https://supabase.com/](https://supabase.com/) and create a free account
2. Create a new project
3. Go to **Settings** → **API** and copy:
   - Project URL
   - Anon/Public Key
4. Go to **SQL Editor** and run this query:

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
```

## Step 5: Get Groq API Key

1. Go to [https://console.groq.com/](https://console.groq.com/)
2. Sign up for a free account
3. Go to **API Keys** and create a new key
4. Copy the key

## Step 6: Create Environment Variables

Create a file named `.env.local` in the "Job Tracker" folder with this content:

```env
# Supabase Configuration (Replace with your actual values)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Groq API Configuration (Replace with your actual key)
GROQ_API_KEY=your-groq-api-key-here

# User Profile (Customize with your information)
USER_NAME=Your Full Name
USER_EMAIL=your.email@example.com
USER_PHONE=+1-234-567-8900
USER_SKILLS=JavaScript,TypeScript,React,Next.js,Python,SQL
USER_EXPERIENCE=5 years of full-stack development experience
```

## Step 7: Run the Development Server

```powershell
npm run dev
```

## Step 8: Open in Browser

Go to [http://localhost:3000](http://localhost:3000)

---

## Testing the Application

1. **Paste a job URL** (try a LinkedIn job posting or Indeed listing)
2. Click **"Generate Tailored Resume"**
3. Wait for the AI to process (15-30 seconds)
4. Check the **Dashboard** to see your saved application
5. Click on the card to view the tailored resume

---

## Troubleshooting

### If `npm install` fails:
- Make sure you're in the correct directory: `cd "c:\Users\courc\Downloads\VisualCodeTest\Job Tracker"`
- Try clearing npm cache: `npm cache clean --force`
- Delete `node_modules` folder and try again

### If the app doesn't start:
- Check that `.env.local` exists and has correct values
- Make sure port 3000 is not in use
- Check for errors in the terminal

### If scraping fails:
- Some websites block scraping (try different job boards)
- Make sure the URL is publicly accessible (not behind login)
- LinkedIn public job postings work best

---

**Need help? Check the README.md for more detailed information!**
