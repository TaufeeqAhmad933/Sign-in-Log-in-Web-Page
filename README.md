# 🔐 Shruthi Bandhu — Auth System (Next.js + Supabase)

A simple, secure authentication system built using **Next.js (App Router)** and **Supabase Auth**.  
This app provides:
- ✅ Login  
- 🆕 Signup  
- 🔁 Forgot Password  
- 🌐 Google OAuth Sign-In  

---

## 🚀 Tech Stack

- **Frontend:** Next.js 15 (TypeScript + Tailwind CSS)
- **Backend:** Supabase Authentication
- **Hosting:** Vercel (Recommended)

## 🧩 Project Setup

### 1️⃣ Clone or Create the Project
If you already have the project folder:
```bash
cd "C:\Users\TAMEEZ\Desktop\testsb\shruthi-bandhu-auth"
If you want to recreate it:

bash
Copy code
cd "C:\Users\TAMEEZ\Desktop"
npx create-next-app@latest shruthi-bandhu-auth --typescript
cd shruthi-bandhu-auth
npm install @supabase/supabase-js
2️⃣ Create Supabase Project
Go to https://supabase.com

Create a new project.

Copy your:

Project URL

anon public key

3️⃣ Setup Environment Variables
Create a .env.local file in your project root:

env
Copy code
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
4️⃣ Configure Supabase Client
Create src/lib/supabaseClient.ts:

ts
Copy code
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
5️⃣ Auth Page (Main Component)
Create the file:
src/app/auth/page.tsx

Paste your full authentication code here (Login / Signup / Forgot Password).

6️⃣ Run the App
Install dependencies:

bash
Copy code
npm install
Start the development server:

bash
Copy code
npm run dev
Then open:
👉 http://localhost:3000/auth

⚙️ Folder Structure
python
Copy code
shruthi-bandhu-auth/
├── src/
│   ├── app/
│   │   ├── auth/
│   │   │   └── page.tsx         # Auth UI (login/signup/forgot)
│   │   └── page.tsx             # Optional landing/test page
│   └── lib/
│       └── supabaseClient.ts    # Supabase setup
├── .env.local                   # Supabase credentials
├── package.json
├── next.config.js
├── tsconfig.json
└── README.md
🔥 Available Commands
Command	Description
npm run dev	Start local dev server
npm run build	Create production build
npm start	Run production build
npm install	Install all dependencies

💡 Notes
To add Google OAuth, enable it in your Supabase Dashboard → Authentication → Providers.

Reset password redirects to /auth/reset-password — you can customize this page later.

Works perfectly on Vercel deployment.

🧠 Author
Tauf (Shruthi Bandhu Project)
Built with ❤️ using Next.js + Supabase.


