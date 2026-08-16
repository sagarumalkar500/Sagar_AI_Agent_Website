# QA Agents — AI-Powered Software Testing Agents Platform

A modern, high-performance, and interactive business website for an **AI-powered QA Testing Agents company**. Built with React 19, TypeScript, Tailwind CSS, and Lucide icons, completely optimized for static deployment on **Vercel**, Cloud Run, or any static host.

---

## 1. Project Overview

**QA Agents** provides autonomous AI testing agents that explore, test, validate, and report issues across web applications and APIs — helping teams ship reliable software faster.

### Key Highlights
- **Modern AI SaaS Aesthetic**: Dark navy theme (`#070b14`), cyan/electric blue accents, glassmorphic cards, and crisp typography.
- **Interactive UI Components**:
  - Live imaginary QA Agent Dashboard with real-time progress indicators and logs.
  - Interactive 6-step agent lifecycle explorer (`Understand → Plan → Execute → Observe → Validate → Report`).
  - Interactive Agent Spec sheets for 6 specialized autonomous roles.
  - 12-capability interactive filter matrix (Core Web, APIs, Specialized, AI/LLM).
  - Dedicated AI/LLM evaluation sandbox (Hallucination detection, RAG grounding, safety testing).
  - Front-end simulated test execution console with real-time step streaming and defect reporting.
  - Smooth animated FAQ accordions, Demo Booking dialog, and quick email contact copier.
- **Zero Backend / Zero Dependencies on Third-Party APIs**: 100% client-side static application.

---

## 2. Local Setup

### Prerequisites
- Node.js 18+ or 20+
- npm, yarn, or pnpm

### Installation
Clone or download the repository and install dependencies:

```bash
npm install
```

---

## 3. Development Command

To start the local development server:

```bash
npm run dev
```

The application will run on `http://localhost:3000` (or the configured port).

---

## 4. Production Build Command

To create an optimized production build:

```bash
npm run build
```

The compiled static assets will be output to the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

---

## 5. Vercel Deployment Instructions

Deploying to Vercel is seamless:

### Option A: Via Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option B: Via Vercel Web Dashboard (Git Integration)
1. Push your repository to GitHub, GitLab, or Bitbucket.
2. In the [Vercel Dashboard](https://vercel.com/new), select **Import Project**.
3. Choose the repository.
4. Set the build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Click **Deploy**.

---

## 6. How to Change Company Name & Branding

- **Brand Name**: Search and replace `"QA Agents"` in:
  - `index.html` (Title, Open Graph meta tags)
  - `metadata.json`
  - `src/components/Navbar.tsx`
  - `src/components/Footer.tsx`
- **Taglines & Slogans**:
  - Update primary messaging in `src/components/Hero.tsx` and `src/components/Footer.tsx`.

---

## 7. How to Change Contact Details & Social Links

- **Email Address**: Edit `contactEmail` in `src/components/Contact.tsx`.
- **Social URLs (LinkedIn / GitHub)**:
  - Edit links in `src/components/Contact.tsx` and `src/components/Footer.tsx`.

---

## 8. How to Add or Customize AI Testing Agents

All agent specifications are defined in `src/components/AgentCards.tsx` within the `agents` array.

To add a new agent, simply append an object conforming to the `Agent` interface:

```typescript
{
  id: 'security-agent',
  name: 'AI Security Tester',
  role: 'Vulnerability Scanning & Auth Bypass',
  description: 'Audits OWASP Top 10 vulnerabilities, CORS policies, and token integrity.',
  iconName: 'Shield',
  color: 'from-emerald-500 to-cyan-500',
  capabilities: [
    'Auth token tampering',
    'CORS & CSRF misconfiguration discovery',
    'Sensitive data leak detection in DOM'
  ],
  sampleOutput: {
    title: 'Security Scan: Auth Headers',
    metrics: '0 Vulnerabilities • 1 Warning',
    logs: [
      'Verified SameSite cookie flags',
      'Tested JWT header spoofing resilience'
    ]
  }
}
```

---

## 9. How to Modify Colors & Styling

- **Theme Colors**: Defined in `src/index.css` and Tailwind utility classes across components (`#070b14` for background, `cyan-400` / `blue-500` for accents).
- **Global Typography**: Configured in `src/index.css` using Google Fonts **Plus Jakarta Sans** and **JetBrains Mono**.

---

## License

MIT License © 2026 QA Agents.
