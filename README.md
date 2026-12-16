<div align="center">
  <img src="public/mca-logo.png" alt="BITM MCA Logo" width="120" />
  
  # 🎓 MCA Department Digital Portal
  ### Ballari Institute of Technology and Management (BITM)
  *An Autonomous Institute under Visvesvaraya Technological University (VTU), Belagavi*

  <p align="center">
    <b>A Next-Generation Departmental Portal, Academic LMS, Research Hub, and AI Intelligence Suite</b>
  </p>

  [![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
  [![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
  [![Supabase](https://img.shields.io/badge/Supabase-Database%20%26%20Auth-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com/)
  [![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#license)

  <br />

   **If you find this project impressive or helpful, please consider giving it a Star!** 

  ---
</div>

## 📌 Table of Contents
- [✨ Key Features](#-key-features)
- [🏗 Architecture & Modules](#-architecture--modules)
- [🤖 AI Extractor & NexaAI Intelligence](#-ai-extractor--nexaai-intelligence)
- [🛠 Tech Stack](#-tech-stack)
- [🚀 Quick Start & Installation](#-quick-start--installation)
- [⚙ Environment Configuration](#-environment-configuration)
- [🔒 Authentication & Security](#-authentication--security)
- [📜 License & Credits](#-license--credits)

---

##  Key Features

###  1. Student Academic & LMS Hub
- **Universal USN Result System**: Instantly fetch semester marksheets, SGPA, and cumulative CGPA across all batch cycles (**2023–2025, 2024–2026, 2025–2027, 2026–2028+**).
- **LMS Study Notes & Materials**: Unit-wise PDF materials, previous question papers, syllabus blueprints, and inline document preview.
- **Placement & Industry Career Records**: Tracks top tier placements, CTC packages, domain roles, and student hiring analytics.

###  2. Research & Innovation Hub (`/research`)
- **R&D Audit Dashboard**: Live visual counters summarizing peer-reviewed journals, IEEE conference papers, patents, books, and FDP workshops.
- **Journals & Conference Proceedings**: Indexed publications across Springer (Q1), Elsevier (Q2), IEEE, and ITM Web of Conferences.
- **Intellectual Property (Patents)**: Published Indian Patent applications & Grants with direct verification links to the official **Indian Patent Office (IPO)** portal.
- **Global Industry Certifications**: Categorized tracking for AWS Cloud, Oracle Foundations, Anthropic Model Context Protocol, NPTEL SWAYAM, and proctored technical exams.
- **Ph.D Research Scholars Banner**: Dedicated interactive spotlight highlighting registered Ph.D scholars within the department.

###  3. HOD & Administrator Control Center (`/admin`)
- **Global Student & Faculty Search**: Search student profiles by USN, Name, Company, or CGPA, alongside faculty contributions.
- **Batch Management**: Live oversight across 1st, 2nd, 3rd, and 4th-semester MCA cohorts.
- **Audit Logs & Permissions**: Role management controls for Admins, HODs, Faculty members, and Students.

###  4. Infrastructure & Campus Facilities (`/infrastructure/labs`)
- Unified lab equipment specifications, server specs, and software toolkits (**VS Code, Android Studio IDE, Python Anaconda, Oracle DBA**).
- Factual classroom capabilities and interactive floor plans.

---

##  AI Extractor & NexaAI Intelligence

###  1. AI Data Extraction & Content Ingestion Studio
Built directly into the portal for Faculty and Administrators:
- **PDF & Document Parsing**: Upload course syllabus, workshop brochures, or notes to automatically extract metadata, dates, coordinators, and topics.
- **Automated Ingestion**: Seamlessly syncs extracted details into the LMS study database.

###  2. NexaAI Database Chatbot Assistant
- Context-aware chatbot trained on the department schema.
- Answers queries regarding student USNs, academic marks, placement statistics, and faculty publications in real time.

---

##  Tech Stack

| Domain | Technology |
| :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router & Server Actions) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **UI & Styling** | [React 19](https://react.dev/), [TailwindCSS v4](https://tailwindcss.com/), Glassmorphism |
| **Animations** | [Framer Motion 12](https://framer.com/motion), [GSAP](https://greensock.com/gsap/) |
| **3D Graphics** | [Three.js](https://threejs.org/) / React Three Fiber |
| **Database & Auth** | [Supabase](https://supabase.com/) (PostgreSQL & SSR Auth Client) |
| **AI Integration** | [Vercel AI SDK](https://sdk.vercel.ai/docs), OpenAI API |
| **Icons** | [Lucide React](https://lucide.dev/) |

---

##  Quick Start & Installation

### Prerequisites
- **Node.js**: `v18.18.0` or higher
- **npm** / **yarn** / **pnpm**

### Step 1: Clone the Repository
```bash
git clone https://github.com/your-username/portal-app.git
cd portal-app
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-instance.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
OPENAI_API_KEY=your-openai-api-key
```

### Step 4: Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to explore the portal.

---

## ⚙ Production Build & Deployment

To verify and create an optimized production build:

```bash
# Type check
npx tsc --noEmit

# Production Build
npm run build

# Start Production Server
npm run start
```

### Deploying to Vercel
1. Push your repository to GitHub.
2. Import project into [Vercel](https://vercel.com).
3. Set **Framework Preset** to `Next.js`.
4. Configure environment variables in project settings and deploy!

---

##  Authentication & Security

- **Dual-Role Access Control**: Administrators and HODs possess unified access to both Admin tools (`/admin`) and Faculty LMS features (`/lms/notes`).
- **Standardized Credentials**: Secured default passwords for faculty directory members and USN-pattern authentication for student cohorts.
- **Middleware Protection**: Server-side cookies (`bitm_user_role`) enforced via Next.js Middleware.

---

##  License & Credits

Developed for the **Department of Master of Computer Applications (MCA)** at **Ballari Institute of Technology & Management (BITM)**, Ballari, Karnataka, India.

Licensed under the [MIT License](LICENSE).

<div align="center">
  <br />
   <b>Don't forget to Star this repository if you like the project!</b> 
</div>

## Unified Review Meeting workspace

The Review Meeting application is integrated into this Next.js portal at `/review-meeting`.
The homepage and shared branding use its indigo, teal, and rounded-card design. Existing
LMS, administration, placement, research, and event routes remain available from navigation.
The former portal homepage is retained at `/department-overview`.

Review routes include agenda, syllabus documents and coverage, second-semester results,
IA attendance and performance analytics, faculty feedback, research activities, roadmap,
proctoring, and the original department, faculty, events, and publications pages. Existing
`/portal` and `/portal/*` URLs redirect into the review workspace.

The imported report data is a snapshot from `Pradhyumnasg/mca-reviewmeeting`, not a live
Supabase sync. Source components and data live in `src/review`; report downloads and images
live in `public/review-files` and `public/review-assets`. Shared styling is defined in
`src/app/review-theme.css`. The integration uses native Next.js routes, with no iframe or
second app server.

Validate imported report calculations and feedback mappings:

```bash
node --test tests/review/*.test.mjs
npx tsc --noEmit
npm run build -- --webpack
```

### Verified uploads and AI extraction

Copy `.env.example` to `.env.local`, keep `OPENAI_API_KEY` server-side, and configure real Supabase Auth accounts for staff. Apply migrations through `0003_verified_ingestion.sql` before testing uploads. The extractor accepts documents up to 20 MB, creates an editable structured preview, and publishes only after staff confirmation. Faculty accounts can publish only to LMS Notes; HOD and admin accounts can publish to all listed destinations.
