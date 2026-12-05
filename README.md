# VertexPath - Enterprise AI Career Operating System

[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot_3-F2F4F9?style=for-the-badge&logo=spring-boot&logoColor=6DB33F)](https://spring.io/projects/spring-boot)
[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com/)
[![Cloudflare R2](https://img.shields.io/badge/Cloudflare_R2-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/r2/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

VertexPath is an all-in-one, microservice-ready **AI Career Development Operating System** designed to bridge fragmented developer tools into a single cohesive journey — from foundational ATS resume benchmarking to live algorithmic complexity audits, voice-powered mock interviews, recruiter cold outreach, compensation negotiation, and public shareable portfolios.


**Official website:** [Launch VertexPath](https://app.vertexpath.workers.dev/)

## Contents

- [Product Showcase](#-product-showcase)
- [Complete Feature Suite](#-complete-feature-suite)
- [Shared Frontend Stack](#shared-frontend-stack)
- [Production Architecture](#production-architecture--cloudflare)
- [Local Development Architecture](#local-development-architecture)
- [Getting Started](#-getting-started-local-development)
- [Production Deployment](#production-deployment)
- [Security and Configuration](#security-and-configuration)
- [Development Status](#development-status)

---

## 📸 Product Showcase

### Cinematic Landing Page
The Obsidian Luxury landing experience features a scroll-controlled glass staircase image sequence, dark surfaces, translucent navigation and blue accents.
![Cinematic landing page](screenshots/landing.png)

### Redesigned Authentication
A split-screen sign-in experience with cinematic imagery, email authentication and Google and GitHub sign-in options displayed in the interface.
![Sign-in interface](screenshots/login.png)

### 📊 Gamified Skill Dashboard & Career Route Tracker
Real-time milestone tracking that synchronizes with your actual progress across roadmaps, project blueprints, coding challenges, and mock interviews.
![Dashboard](screenshots/dashboard.png)

### 🗺️ AI-Generated Syllabus Roadmaps & Printable PDF Export
Customized week-by-week curriculum roadmaps with estimated hours and 1-click Markdown or high-resolution PDF exports.
![Syllabus Roadmap](screenshots/roadmap.png)

### 🛠️ Developer Project Sandbox & Architecture Downloader
Scaffolds copy-paste ready directory trees, PostgreSQL relational schemas, and REST endpoint blueprints.
![Project Generator](screenshots/project_generator.png)

### 🔑 Secure OTP Email Verification & Profile Security
Production-grade 6-digit numeric OTP authentication with token renewal and persistent session security.
![Authentication & Verification](screenshots/verification.png)

---

## 🌟 Complete Feature Suite

### 1. 💌 AI Cold Outreach & Recruiter DM Suite (`/dashboard/outreach`)
- **Multi-Angle Generator**: Instantly crafts 3 high-converting pitches tailored to **Recruiters**, **Engineering Managers**, and **Founders / Hiring Leads**.
- **Tone & Skill Tailoring**: Configurable by target company, role, skills, and energy level (Casual Startup, Direct & Technical, High Energy).
- **1-Click Copy**: Instant clipboard copy with subject line recommendations.

### 2. ⚡ Live Code Challenge & Complexity Analyzer (`/dashboard/coding`)
- **In-Browser Monaco-Style IDE**: Dark-mode syntax editor with multi-language support (Python, JavaScript, TypeScript, Java, C++, Go).
- **Automated Algorithmic Audit**: Calculates **Time Complexity $O(N)$** and **Space Complexity $O(1)$** with mathematical breakdowns.
- **Edge-Case & Refactoring Engine**: Identifies unhandled edge cases and generates optimal production-grade refactored code.

### 3. 💼 Tech Salary & Negotiation Copilot (`/dashboard/compensation`)
- **Market Compensation Breakdown**: Visualizes 25th, 50th (Median), 75th, and 90th percentile total compensation (Base + Equity + Bonus) by Role, Seniority, and Location (US, India, Europe, Remote).
- **Leverage Assessment**: Evaluates negotiation leverage based on competing offers and niche domain experience.
- **Counter-Offer Script Generator**: Generates professional, non-confrontational counter-offer email templates for +10% to +20% increases.

### 4. 🌐 Public Shareable Developer Portfolio (`/p/:username` & `/portfolio/:username`)
- **Public Profile URL**: Showcase verified skills, project blueprints, completed roadmaps, and social handles without requiring a login.
- **Recruiter CTA**: Embedded 1-click "Reach Out" button and copyable markdown badge for GitHub READMEs.

### 5. 🎙️ Voice-Powered Mock Interview Simulator (`/dashboard/interviews`)
- **Text-to-Speech (AI Voice)**: Questions read aloud using browser-native Web Speech synthesis.
- **Speech-to-Text (Voice Dictation)**: Real-time voice answer transcription with live waveform cues.
- **Timed Simulator**: Toggleable 2-minute countdown timer for high-pressure technical screening.
- **Strict Evaluator**: Grades answers 0–100% with detailed architectural critiques and model reference solutions.

### 6. ✨ AI Resume Bullet Point Optimizer (Google XYZ Formula) (`/dashboard/resume`)
- Transforms raw, passive bullet points into 3 high-impact alternatives formatted with Google's `[Accomplished X, as measured by Y, by doing Z]` standard (Performance, Scale, Business).

### 7. 🎯 Job Description (JD) Compatibility Match (`/dashboard/jd-match`)
- Evaluates resume alignment against pasted target job descriptions, highlighting critical tech stack gaps and interview prep topics.

### 8. ⌨️ Global Command Palette (`Ctrl + K` / `⌘ + K`)
- Instant keyboard search modal accessible from any screen for quick navigation across all 10+ modules.

### 9. 🧭 Interactive Product Tour
- Multi-step onboarding walkthrough with step indicators, "Next", "Back", "Skip", and keyboard navigation.

### 10. 🏆 Verified Career Readiness Badge & Daily Streak Booster
- Gamified 5-minute technical drills that award XP and maintain daily study streaks, with dark-mode certified badges ready for LinkedIn.

---

## Shared Frontend Stack

The React application is the common presentation layer for the cloud deployment and the local development environment. It provides public landing and authentication screens, authenticated career tools, navigation and reusable UI components.

| Technology | Responsibility |
| --- | --- |
| React 19 | Component-based application UI and state-driven rendering |
| TypeScript | Static typing for components, application data and API contracts |
| Vite | Development server, module transformation and optimized production builds |
| Tailwind CSS | Utility-based styling and responsive layouts |
| Framer Motion | Interface transitions and motion effects |
| Lucide React | Consistent interface iconography |
| Axios | HTTP requests to REST services |
| TanStack React Query | Server-state fetching, caching and synchronization |
| Google Fonts | Outfit, Plus Jakarta Sans and Inter typography |
| Browser Web Speech APIs | Speech synthesis and recognition for interview experiences, subject to browser support |

### Visual design and motion

- **Obsidian Luxury:** dark visual surfaces, high-contrast typography and restrained accent colors.
- **Liquid Glass-inspired UI:** translucent surfaces, layered panels and glass-style navigation.
- **Cinematic landing experience:** a scroll-controlled staircase image sequence that advances and reverses with page scrolling.
- **Authentication redesign:** a split-screen layout with cinematic imagery and sign-in controls.
- **Branding:** dedicated VertexPath logo, favicon and application identity assets.

---

## Production Architecture — Cloudflare

The live deployment uses a Cloudflare-centered infrastructure rather than the local Java/Python service topology. The official public application is available at **[app.vertexpath.workers.dev](https://app.vertexpath.workers.dev/)**.

### Production technology stack

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Web delivery | Cloudflare Pages | Frontend hosting and static web delivery within the production stack |
| Application runtime | Cloudflare Workers | Serverless application execution and API handling |
| Object storage | Cloudflare R2 | Storage and retrieval of application objects and files |
| AI integration | AI APIs | External model capabilities for AI-assisted workflows |
| Service communication | REST APIs | HTTP-based request and response contracts |
| Source control | Git | Change tracking, commits and version history |
| Repository | GitHub | Central source repository and collaboration |
| Deployment tooling | Cloudflare Wrangler | Command-line deployment and Worker configuration |

### Production architecture overview

```mermaid
graph TD
    User[Browser / React application] --> Live[Official workers.dev application]
    subgraph Cloudflare[Cloudflare production stack]
        Live --- Workers[Cloudflare Workers]
        Pages[Cloudflare Pages]
        R2[(Cloudflare R2 object storage)]
    end
    Workers -. REST integration .-> AI[AI APIs]
    Workers -. Object access .-> R2
    Git[Git / GitHub] -. Deployment workflow .-> Cloudflare
```

This is a conceptual infrastructure overview, not a binding-level deployment specification. The official endpoint is on Workers; the exact division of frontend delivery between Pages and Workers, API routes, R2 bindings and AI providers is governed by the actual deployment configuration. Dotted connections represent conceptual integrations rather than verified request paths.

### Responsibilities and environment boundaries

- **Pages and Workers:** provide the cloud web-delivery and execution capabilities. Workers can also serve built frontend assets; the public URL alone does not establish which assets are delivered by Pages.
- **R2:** provides object storage. It is not a relational database and is not documented as a replacement for PostgreSQL's relational features.
- **AI APIs:** provide model-backed capabilities. Production model names, provider credentials and quotas are deployment-specific and are not assumed here.
- **REST APIs:** define the communication boundary between application interfaces and service logic.
- **Git and GitHub:** maintain source history independently of the deployed runtime.

### Live deployment

| Component | Environment | Endpoint |
| --- | --- | --- |
| VertexPath application | Cloudflare production | [Launch VertexPath](https://app.vertexpath.workers.dev/) |
| API runtime | Cloudflare Workers | Configured application routes |
| Frontend delivery | Cloudflare Pages / Workers | See official application URL |
| Object storage | Cloudflare R2 | Configured storage bindings; no public endpoint documented |
| AI services | AI APIs | Provider-specific configuration |

---

## Local Development Architecture

The repository retains its full-stack local development environment. Spring Boot and FastAPI remain available for local execution; their presence in the repository does not imply that those services are separately hosted in production.

### Local technology stack

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Frontend | React 19, TypeScript, Vite | Local web application and development server |
| Backend language | Java 21 | Java application runtime |
| Backend framework | Spring Boot 3 | REST controllers, service logic and application configuration |
| Persistence | Spring Data JPA | Relational entity mapping and repository abstractions |
| Security | Spring Security, JWT | Authentication and authorization in the local backend architecture |
| Relational database | PostgreSQL | Structured relational persistence in the documented local setup |
| AI language | Python 3.12 | AI microservice runtime |
| AI service framework | FastAPI | Python HTTP endpoints and interactive API documentation |
| AI orchestration | LangChain | AI workflow integration and orchestration |
| Model integration | Google Gemini API | Model access through the documented local AI configuration |
| Vector storage dependency | ChromaDB 0.5.3 | Embedding storage and similarity-search capability; listed in requirements.txt, active usage not verified |
| Containerization | Docker | Isolated service runtime environments |
| Orchestration | Docker Compose | Coordinated local startup of frontend, backend, AI service and database |
| Build tooling | Maven Wrapper, npm, pip | Java, JavaScript and Python dependency/build workflows |

### Local architecture diagram

```mermaid
graph TD
    Browser[Browser] --> React[React / Vite frontend]
    React -->|REST API| Java[Java 21 / Spring Boot 3]
    Java -->|Spring Data JPA| DB[(Local PostgreSQL)]
    Java -->|Internal REST| Python[Python / FastAPI]
    Python -->|AI integration| Gemini[Google Gemini API]
    Python -. Optional vector dependency .-> Chroma[(ChromaDB 0.5.3)]
```

The diagram follows the documented local service design. ChromaDB is shown as a dependency rather than a confirmed active retrieval pipeline.

### Repository organization

```text
vertexpath/
├── README.md
├── screenshots/                 # Product showcase images
├── pathpilot-frontend/          # React and TypeScript application
│   ├── public/                  # Static assets and animation frames
│   └── src/                     # Pages, components and application logic
├── pathpilot-backend/           # Spring Boot backend
└── pathpilot-ai-service/        # FastAPI AI microservice
    └── requirements.txt         # Python dependencies
```

The existing PathPilot directory names are retained for compatibility with the local setup.

---

## 🚀 Getting Started (Local Development)

### 📋 Prerequisites
- Install [Docker Desktop](https://www.docker.com/products/docker-desktop/).
- Acquire a **Google AI Studio API Key** from [Google AI Studio](https://aistudio.google.com/).

### 🐳 Option A: Running via Docker Compose (Recommended)

1. Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
2. Boot all containers (PostgreSQL, Python AI Service, Spring Boot Backend, and React Frontend):
   ```bash
   docker compose up --build -d
   ```
3. Access your local services:
   - **React Frontend**: [http://localhost:3000](http://localhost:3000)
   - **Spring Boot Backend**: [http://localhost:8080](http://localhost:8080)
   - **FastAPI AI Engine**: [http://localhost:8000/docs](http://localhost:8000/docs)
   - **PostgreSQL Database**: Port mapped to `5439`

---

### 🔧 Option B: Running Services Individually (Without Docker)

#### 1. Start Python AI Microservice
```bash
cd pathpilot-ai-service
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
python app/main.py
```

#### 2. Start Spring Boot Backend
```bash
cd pathpilot-backend
./mvnw spring-boot:run
```

#### 3. Start React Frontend
```bash
cd pathpilot-frontend
npm install
npm run dev
```

---

## Production Deployment

The current production application is deployed using Cloudflare Wrangler. Run the following from the repository root, using the existing authenticated Cloudflare account and Worker configuration:

```bash
cd pathpilot-frontend
npm run build
npx wrangler deploy
```

The build command compiles TypeScript and produces the Vite production output. Wrangler deploys according to the project's existing configuration. Confirm the target Worker before deploying; do not create a replacement application unintentionally.

### Release workflow

1. Review the source changes and check for sensitive files.
2. Run the production build and applicable tests.
3. Stage the intended source files, documentation and required assets.
4. Commit the changes and push to the repository's main branch.
5. Deploy using the existing Wrangler configuration when application changes require it.
6. Verify the official website, authentication, navigation and API-dependent features.

```bash
git status
git diff --cached --stat
git push origin main
```

A README-only commit does not require a manual application redeployment. GitHub integration may independently trigger builds if configured.

## Security and Configuration

- Keep API keys, tokens, passwords and local environment files out of Git history.
- Store production credentials using the appropriate Cloudflare secret configuration rather than embedding them in browser code.
- Treat R2 access policies and bindings as deployment configuration; avoid exposing private objects unintentionally.
- Review public screenshots for personal information and credentials before committing them.
- Keep local and production service configuration separate.
- Verify authentication and authorization behavior in each environment independently; a successful frontend build does not establish security or end-to-end correctness.

## Development Status

### Recent updates

- Cinematic scroll-controlled landing experience and refreshed authentication UI.
- Obsidian Luxury and Liquid Glass-inspired styling.
- Updated branding assets and public-facing navigation.
- Cloudflare-centered production infrastructure documentation.
- New landing and login screenshots alongside the existing feature showcase.
- Successful local TypeScript and Vite production build for the recent frontend update.

### Planned refinements

- Evaluate the higher-frame-count animation sequence and optimize loading and scroll smoothness.
- Refine navigation, public content and founder/About page presentation.
- Refresh remaining product screenshots after the next UI update.
- Continue verifying production feature behavior and responsive layouts.

The feature descriptions above preserve the existing project documentation; individual production feature behavior and exact cloud bindings have not been independently audited for this README revision.

---

## 📄 License
VertexPath is proprietary software developed for accelerated developer career readiness. All rights reserved.