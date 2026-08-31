<p align="center">
  <img src="https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178c6?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8.x-646cff?style=for-the-badge&logo=vite" alt="Vite" />
  <img src="https://img.shields.io/badge/Express-5.x-000?style=for-the-badge&logo=express" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-9.x-47a248?style=for-the-badge&logo=mongodb" alt="MongoDB" />
  <img src="https://img.shields.io/badge/License-ISC-green?style=for-the-badge" alt="License" />
</p>

# 🎓 AwaazSetu — VernacularEdu AI

> **Bridging Languages, Empowering Education.**
>
> An AI-powered multilingual education platform designed to help teachers in India's tribal regions deliver FLN (Foundational Literacy and Numeracy) curriculum in students' mother tongues — Santhali (Ol Chiki), Ho, Mundari — bridged from Hindi/English.

---

## 📋 Table of Contents

- [Problem Statement](#-problem-statement)
- [Solution Overview](#-solution-overview)
- [Key Features](#-key-features)
- [Architecture](#-architecture)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Data Flow & Workflow](#-data-flow--workflow)
- [API Reference](#-api-reference)
- [Database Models](#-database-models)
- [Frontend Pages & Routes](#-frontend-pages--routes)
- [State Management](#-state-management)
- [Offline-First Strategy](#-offline-first-strategy)
- [AI & Translation Engine](#-ai--translation-engine)
- [Authentication Flow](#-authentication-flow)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Research & References](#-research--references)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🔍 Problem Statement

India's National Education Policy (NEP) 2020 mandates instruction in the child's **mother tongue** for Classes 1–5. In Jharkhand's tribal belt, teachers face a critical challenge:

| Challenge | Impact |
|-----------|--------|
| **Teaching materials exist only in Hindi/English** | Tribal children cannot comprehend lessons |
| **No translation tools** for Santhali, Ho, Mundari | Teachers rely on ad-hoc verbal translation |
| **Inconsistent internet connectivity** in rural schools | Cloud-only tools are unusable |
| **No bilingual curriculum resources** | FLN (Foundational Literacy & Numeracy) goals are missed |
| **Limited digital literacy among teachers** | Complex tools go unused |

> **Research Insight:** According to UNESCO's *Global Education Monitoring Report*, children learn **6× faster** when taught in their mother tongue during foundational years.

---

## 💡 Solution Overview

**AwaazSetu** ("Voice Bridge") provides a complete, teacher-centric platform that:

1. **Translates** classroom instructions from Hindi → Santhali / Ho / Mundari in real-time
2. **Generates** bilingual lesson plans, worksheets, and flashcards aligned to FLN competencies
3. **Works offline** — all critical resources are available without internet
4. **Uses AI** to create culturally relevant, grade-appropriate content
5. **Supports speech** — text-to-speech and speech-to-text for oral-first tribal languages

---

## ✨ Key Features

### 🎤 Live Classroom Translation
Real-time speech-to-text → translation → text-to-speech pipeline. The teacher speaks in Hindi, and the system outputs the translation in the selected tribal language with audio playback.

### 🔄 Translate Tool
Dedicated translation workspace supporting **5 languages** — Hindi (hi), Santhali (sat), Ho (hoc), Mundari (unr), and English (en) — with curated, FLN-validated dictionaries and prototype AI fallback.

### 📚 Lesson Plan Generator
AI-powered lesson creation that produces structured, bilingual lesson plans with:
- Teacher script (Hindi) + translated script (Santhali)
- Learning objectives mapped to FLN competency codes
- Student activities using local context (seeds, sticks, village examples)
- Practice questions and homework

### 📝 Worksheet Generator
Creates bilingual worksheets with question types: Multiple Choice, Counting, Matching, Fill-in-the-blanks, Circle-the-answer, and Image Identification.

### 🃏 Flashcard System
Visual vocabulary cards in categories: Animals, Fruits, Vegetables, Numbers, Colors, Shapes, Body Parts, Classroom Objects, and Nature — each with emoji visuals, pronunciation guides, and Ol Chiki script.

### 📊 Assessment Engine
Auto-generated bilingual assessments aligned to curriculum standards, with scoring and explanation support.

### 📖 Curriculum Browser
Complete FLN curriculum mapped by class level, subject, competency code, and language — providing teachers a structured view of what to teach.

### 📥 Offline Library
Download and cache all resources locally. Sync when connectivity returns. Manifest-based resource tracking ensures no data loss.

### ⚙️ Settings & Preferences
Theme selection, audio speed/volume, auto-sync toggle, language preference, and online/offline mode switching.

---

## 🏗 Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React + Vite)                   │
│                                                                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────────┐ │
│  │  Pages   │  │Components│  │  Store   │  │    Services      │ │
│  │(14 views)│  │  (UI +   │  │(Zustand) │  │ mockServices.ts  │ │
│  │          │  │  Layout) │  │          │  │  apiClient.ts    │ │
│  └────┬─────┘  └──────────┘  └────┬─────┘  └───────┬──────────┘ │
│       │                           │                 │            │
│       └───────────────────────────┴─────────────────┘            │
│                            │                                     │
│               Vite Dev Proxy (/api → :5001)                      │
└────────────────────────────┼─────────────────────────────────────┘
                             │
                   HTTP / REST (JSON)
                             │
┌────────────────────────────┼─────────────────────────────────────┐
│                        BACKEND (Express 5)                       │
│                                                                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────────┐ │
│  │  Routes  │  │Controllers│ │Middleware │  │  Integrations    │ │
│  │(10 route │  │(10 ctrl  │  │ • Auth   │  │  • AI Content    │ │
│  │ modules) │  │ modules) │  │ • Error  │  │  • Translation   │ │
│  └──────────┘  └──────────┘  │ • Rate   │  │  • Speech (STT)  │ │
│                              │   Limit  │  │  • TTS           │ │
│                              └──────────┘  └──────────────────┘ │
│                                                                  │
│                    ┌──────────────────────┐                      │
│                    │    MongoDB (Mongoose) │                      │
│                    │    10 Collections     │                      │
│                    └──────────────────────┘                      │
└──────────────────────────────────────────────────────────────────┘
```

### Resilient Data Flow Pattern

The platform uses a **"Backend-First, Offline-Fallback"** architecture:

```
User Action
    │
    ▼
mockServices.ts  ──── try ───▶  apiClient.ts  ──▶  Backend API
    │                                                    │
    │ ◀── catch (network error / backend down) ──────────┘
    │
    ▼
Local mockData.ts (curated FLN-compliant content)
```

This ensures the app **always works**, whether connected to the backend or completely offline.

---

## 🛠 Technology Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.2 | UI component library |
| **TypeScript** | 6.0 | Type-safe development |
| **Vite** | 8.2 | Build tool with HMR |
| **Tailwind CSS** | 4.3 | Utility-first CSS framework |
| **Zustand** | 5.0 | Lightweight state management |
| **React Router** | 7.18 | Client-side routing |
| **Framer Motion** | 13.1 | Smooth animations |
| **Lucide React** | 1.37 | Icon library |
| **clsx + tailwind-merge** | – | Conditional class utilities |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| **Express** | 5.2 | REST API framework |
| **Mongoose** | 9.9 | MongoDB ODM |
| **JSON Web Token** | 9.0 | Authentication tokens |
| **bcrypt** | 6.0 | Password hashing |
| **Zod** | 4.5 | Environment variable & input validation |
| **Helmet** | 8.3 | HTTP security headers |
| **express-rate-limit** | 8.7 | API rate limiting |
| **Multer** | 2.3 | File upload handling (audio) |
| **Pino** | 10.3 | Structured JSON logging |
| **Swagger** | 6.3 | API documentation generation |
| **Nodemon** | 3.1 | Development hot-reload |

### Infrastructure
| Technology | Purpose |
|------------|---------|
| **MongoDB** | Document database |
| **Node.js** | Server runtime |
| **Vite Proxy** | Development API proxy (`/api` → `localhost:5001`) |

---

## 📁 Project Structure

```
AwaazSetu/
├── public/                          # Static assets
├── src/                             # ─── FRONTEND ───
│   ├── App.tsx                      # Root component, routes, auth init
│   ├── App.css                      # Global styles & design tokens
│   ├── index.css                    # Tailwind base + custom utilities
│   ├── main.tsx                     # Vite entry point
│   │
│   ├── pages/                       # Page components (14 total)
│   │   ├── Landing.tsx              # Public landing page
│   │   ├── Login.tsx                # Authentication page
│   │   ├── Dashboard.tsx            # Teacher dashboard (home)
│   │   ├── Demo.tsx                 # 8-step guided demo walkthrough
│   │   ├── LiveClassroom.tsx        # Real-time translation (STT → TL → TTS)
│   │   ├── Translate.tsx            # Text translation workspace
│   │   ├── Curriculum.tsx           # FLN curriculum browser
│   │   ├── Assessments.tsx          # Bilingual assessment engine
│   │   ├── OfflineLibrary.tsx       # Offline resource manager
│   │   ├── Settings.tsx             # User preferences
│   │   ├── lessons/
│   │   │   ├── LessonLibrary.tsx    # Browse all lessons
│   │   │   └── CreateLesson.tsx     # AI lesson generator form
│   │   ├── worksheets/
│   │   │   ├── WorksheetLibrary.tsx # Browse all worksheets
│   │   │   └── CreateWorksheet.tsx  # AI worksheet generator form
│   │   └── flashcards/
│   │       ├── FlashcardLibrary.tsx # Browse flashcard sets
│   │       └── CreateFlashcards.tsx # AI flashcard generator form
│   │
│   ├── layouts/
│   │   └── GlobalAppShell.tsx       # Sidebar + top bar + outlet
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── LanguageSelector.tsx # Language dropdown
│   │   │   ├── ToastContainer.tsx   # Notification toasts
│   │   │   └── EmptyState.tsx       # Empty data placeholder
│   │   ├── shared/                  # Shared components
│   │   └── layout/                  # Layout components
│   │
│   ├── services/
│   │   ├── apiClient.ts             # REST client (auth, CRUD, translate, sync)
│   │   └── mockServices.ts          # Service gateway (API-first, mock-fallback)
│   │
│   ├── store/
│   │   └── index.ts                 # Zustand global state
│   │
│   ├── data/
│   │   └── mockData.ts              # Curated FLN-compliant offline data
│   │
│   ├── types/
│   │   └── index.ts                 # TypeScript interfaces & types
│   │
│   └── utils/                       # Utility functions
│
├── Backend/                         # ─── BACKEND ───
│   ├── src/
│   │   ├── server.ts                # Entry point (DB connect + listen)
│   │   ├── app.ts                   # Express app (middleware + routes)
│   │   │
│   │   ├── config/
│   │   │   ├── db.ts                # MongoDB connection (Mongoose)
│   │   │   ├── env.ts               # Zod-validated environment variables
│   │   │   └── swagger.ts           # Swagger/OpenAPI configuration
│   │   │
│   │   ├── routes/                  # Route definitions (10 modules)
│   │   │   ├── authRoutes.ts        # /api/auth/*
│   │   │   ├── lessonRoutes.ts      # /api/lessons/*
│   │   │   ├── worksheetRoutes.ts   # /api/worksheets/*
│   │   │   ├── flashcardRoutes.ts   # /api/flashcards/*
│   │   │   ├── translationRoutes.ts # /api/translate
│   │   │   ├── speechRoutes.ts      # /api/speech/*
│   │   │   ├── liveTranslationRoutes.ts  # /api/live-translation
│   │   │   ├── curriculumRoutes.ts  # /api/curriculum/*
│   │   │   ├── assessmentRoutes.ts  # /api/assessments/*
│   │   │   └── syncRoutes.ts        # /api/sync/*
│   │   │
│   │   ├── controllers/             # Request handlers (10 modules)
│   │   ├── models/                  # Mongoose schemas (10 models)
│   │   ├── middleware/
│   │   │   ├── authMiddleware.ts    # JWT verification + role guard
│   │   │   └── errorHandler.ts      # Centralized error handling
│   │   │
│   │   ├── integrations/            # External service providers
│   │   │   ├── ai/
│   │   │   │   ├── ContentGenerationProvider.ts   # Interface
│   │   │   │   └── PrototypeContentProvider.ts    # Prototype AI generator
│   │   │   ├── translation/
│   │   │   │   ├── TranslationProvider.ts         # Interface
│   │   │   │   └── PrototypeTranslationProvider.ts # Curated dictionary + AI
│   │   │   └── speech/
│   │   │       ├── SpeechRecognitionProvider.ts    # STT interface
│   │   │       ├── PrototypeSpeechProvider.ts      # Prototype STT
│   │   │       ├── TextToSpeechProvider.ts         # TTS interface
│   │   │       └── PrototypeTTSProvider.ts         # Prototype TTS
│   │   │
│   │   ├── services/                # Business logic layer
│   │   ├── validators/              # Input validation (Zod schemas)
│   │   ├── data/                    # Seed data & translation dictionaries
│   │   ├── types/                   # TypeScript type definitions
│   │   └── utils/
│   │       ├── errors.ts            # Custom error classes (6 types)
│   │       ├── jwt.ts               # JWT sign & verify utilities
│   │       └── logger.ts            # Pino structured logger
│   │
│   ├── scripts/
│   │   └── seed.ts                  # Database seeding script
│   │
│   ├── .env.example                 # Environment variable template
│   └── package.json                 # Backend dependencies
│
├── vite.config.ts                   # Vite + proxy configuration
├── package.json                     # Frontend dependencies + scripts
├── tsconfig.json                    # TypeScript configuration
├── .gitignore                       # Git ignore rules (includes .env)
└── README.md                        # ← You are here
```

---

## 🔄 Data Flow & Workflow

### 1. Teacher Login Flow

```mermaid
sequenceDiagram
    participant T as Teacher
    participant F as Frontend
    participant A as apiClient
    participant B as Backend
    participant DB as MongoDB

    T->>F: Enter email + password
    F->>A: apiClient.login(email, password)
    A->>B: POST /api/auth/login
    B->>DB: Find user by email
    DB-->>B: User document
    B->>B: Compare bcrypt hash
    B->>B: Generate JWT token
    B-->>A: { user, token }
    A->>A: Store token in localStorage
    A-->>F: Return user data
    F->>F: Zustand: login(user)
    F-->>T: Redirect to Dashboard
```

### 2. Content Generation Flow (e.g., Lesson Creation)

```mermaid
sequenceDiagram
    participant T as Teacher
    participant MS as mockServices
    participant AC as apiClient
    participant BE as Backend
    participant AI as AI Provider
    participant DB as MongoDB

    T->>MS: createLesson(input)
    MS->>AC: apiClient.createLesson(input)
    AC->>BE: POST /api/lessons/generate
    BE->>AI: PrototypeContentProvider.generate()
    AI-->>BE: Generated lesson content
    BE->>DB: Save Lesson document
    DB-->>BE: Saved lesson
    BE-->>AC: { success: true, data: lesson }
    AC-->>MS: Formatted Lesson object
    MS-->>T: New lesson displayed

    Note over MS,AC: If backend fails:
    MS->>MS: Fallback to local generation
    MS-->>T: Locally generated lesson
```

### 3. Offline-First Resource Loading

```mermaid
flowchart TD
    A[Page Loads] --> B{Try Backend API}
    B -->|Success + Data| C[Return Backend Data]
    B -->|Error / Empty| D[Use Local mockData]
    C --> E[Render in UI]
    D --> E
    E --> F{User Creates Content}
    F -->|Online| G[POST to Backend]
    F -->|Offline| H[Store Locally]
    G --> I[Sync to mockData cache]
    H --> J[Queue for Later Sync]
```

---

## 📡 API Reference

All endpoints are prefixed with `/api`. Authentication is via `Bearer <JWT>` in the `Authorization` header.

### Authentication

| Method | Endpoint | Auth | Rate Limit | Description |
|--------|----------|------|------------|-------------|
| `POST` | `/api/auth/register` | ❌ | – | Register a new teacher |
| `POST` | `/api/auth/login` | ❌ | 10/15min | Login and receive JWT |
| `GET` | `/api/auth/me` | ✅ | – | Get current user profile |
| `POST` | `/api/auth/logout` | ✅ | – | Invalidate session |

### Lessons

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/lessons/generate` | ✅ | AI-generate a new bilingual lesson |
| `GET` | `/api/lessons` | ✅ | List all lessons |
| `GET` | `/api/lessons/:id` | ✅ | Get lesson by ID |
| `PUT` | `/api/lessons/:id` | ✅ | Update a lesson |
| `DELETE` | `/api/lessons/:id` | ✅ | Delete a lesson |

### Worksheets

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/worksheets/generate` | ✅ | AI-generate bilingual worksheet |
| `GET` | `/api/worksheets` | ✅ | List all worksheets |
| `GET` | `/api/worksheets/:id` | ✅ | Get worksheet by ID |
| `PUT` | `/api/worksheets/:id` | ✅ | Update a worksheet |
| `DELETE` | `/api/worksheets/:id` | ✅ | Delete a worksheet |

### Flashcards

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/flashcards/generate` | ✅ | AI-generate flashcard set |
| `GET` | `/api/flashcards` | ✅ | List all flashcard sets |
| `GET` | `/api/flashcards/:id` | ✅ | Get flashcard set by ID |
| `PUT` | `/api/flashcards/:id` | ✅ | Update a flashcard set |
| `DELETE` | `/api/flashcards/:id` | ✅ | Delete a flashcard set |

### Translation

| Method | Endpoint | Auth | Rate Limit | Description |
|--------|----------|------|------------|-------------|
| `POST` | `/api/translate` | ✅ | 30/min | Translate text between languages |

### Speech

| Method | Endpoint | Auth | Rate Limit | Description |
|--------|----------|------|------------|-------------|
| `POST` | `/api/speech/transcribe` | ✅ | 20/min | Speech-to-text (audio upload) |
| `POST` | `/api/speech/synthesize` | ✅ | 20/min | Text-to-speech |

### Live Translation

| Method | Endpoint | Auth | Rate Limit | Description |
|--------|----------|------|------------|-------------|
| `POST` | `/api/live-translation` | ✅ | 20/min | Full pipeline: STT → Translate → TTS |

### Curriculum

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/curriculum` | ✅ | List all curriculum items |
| `GET` | `/api/curriculum/:id` | ✅ | Get curriculum item by ID |

### Assessments

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/assessments/generate` | ✅ | AI-generate assessment |
| `GET` | `/api/assessments` | ✅ | List all assessments |
| `GET` | `/api/assessments/:id` | ✅ | Get assessment by ID |
| `POST` | `/api/assessments/:id/submit` | ✅ | Submit answers for grading |

### Sync & Offline

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/sync/manifest` | ❌ | Get offline resource manifest |
| `GET` | `/api/sync/changes` | ❌ | Get changed resources since last sync |

### Health Check

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/health` | ❌ | Server health + DB status |

---

## 🗄 Database Models

The backend uses **10 Mongoose models** across MongoDB:

| Model | Collection | Key Fields |
|-------|-----------|------------|
| **User** | `users` | name, email, passwordHash, role, preferredLanguage, targetLanguage |
| **Language** | `languages` | code, name, nativeName, supported, translationAvailable, speechRecognitionAvailable |
| **Lesson** | `lessons` | title, classLevel, subject, topic, language, duration, teacherScript, translatedScript, activities, examples |
| **Worksheet** | `worksheets` | title, classLevel, subject, topic, difficulty, questions[] (with bilingual text, options, correctAnswer) |
| **Flashcard** | `flashcards` | title, category, language, cards[] (HindiText, targetText, pronunciation, image) |
| **Assessment** | `assessments` | classLevel, subject, questions[] (question, targetLanguageQuestion, options, correctAnswer, explanation) |
| **Curriculum** | `curriculums` | classLevel, subject, topic, learningOutcome, language, activities |
| **Translation** | `translations` | sourceLanguage, targetLanguage, sourceText, translatedText, confidence, provider, validated |
| **OfflineResource** | `offlineresources` | type, resourceId, language, size, checksum, url, expiresAt |
| **School** | `schools` | name, district, state, block |

---

## 🖥 Frontend Pages & Routes

### Public Routes (no sidebar)

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `Landing` | Marketing page with feature overview |
| `/login` | `Login` | Email/password authentication |
| `/demo` | `Demo` | 8-step interactive guided demo |

### Protected Routes (inside `GlobalAppShell` with sidebar)

| Route | Component | Description |
|-------|-----------|-------------|
| `/dashboard` | `Dashboard` | Teacher home — stats, quick actions, recent items |
| `/live-classroom` | `LiveClassroom` | Real-time speech translation interface |
| `/translate` | `Translate` | Text translation workspace |
| `/lessons` | `LessonLibrary` | Browse and manage lesson plans |
| `/lessons/create` | `CreateLesson` | AI lesson generator form |
| `/worksheets` | `WorksheetLibrary` | Browse and manage worksheets |
| `/worksheets/create` | `CreateWorksheet` | AI worksheet generator form |
| `/flashcards` | `FlashcardLibrary` | Browse flashcard sets |
| `/flashcards/create` | `CreateFlashcards` | AI flashcard generator |
| `/curriculum` | `Curriculum` | FLN curriculum browser |
| `/assessments` | `Assessments` | Bilingual assessment quiz interface |
| `/offline` | `OfflineLibrary` | Offline resource manager |
| `/settings` | `Settings` | User preferences & app configuration |

---

## 📦 State Management

The app uses **Zustand** for global state, defined in `src/store/index.ts`:

```
AppState
├── teacher: Teacher          # Current logged-in teacher profile
├── selectedLanguage          # Active target language (default: 'sat')
├── isOnline                  # Online/Offline mode toggle
├── isDemoMode                # Demo mode flag
├── demoStep                  # Current demo step (1–8)
├── speechSpeed               # TTS playback speed (0.8–1.2)
├── volume                    # Audio volume (0–100)
├── autoPlayAudio             # Auto-play translated audio
├── autoSync                  # Auto-sync when online
├── theme                     # 'light' | 'dark' | 'system'
└── toasts[]                  # Notification stack (auto-dismiss 3.5s)
```

**Actions:** `login()`, `logout()`, `setLanguage()`, `toggleOnlineStatus()`, `setDemoMode()`, `setAudioSettings()`, `addToast()`, etc.

---

## 📥 Offline-First Strategy

AwaazSetu is designed to work in areas with **zero to intermittent connectivity**:

| Layer | Offline Strategy |
|-------|-----------------|
| **Service Layer** (`mockServices.ts`) | Every service function wraps API calls in `try/catch` — on failure, serves curated local data from `mockData.ts` |
| **Local Mock Data** (`mockData.ts`) | Pre-loaded with FLN-compliant bilingual content: 3 lessons, 3 worksheets, 5 flashcard sets, 8 curriculum items, 6 assessments, 4 offline resources |
| **Content Creation** | If the backend is unreachable, lesson/worksheet/flashcard creation uses template-based local generation |
| **Translation** | Falls back to a curated dictionary of common classroom phrases (15+ exact translations) |
| **Sync Manifest** (`/api/sync/manifest`) | Resource manifest tracks what's been downloaded, enabling differential sync |
| **Token Persistence** | JWT stored in `localStorage` survives page refreshes and reconnections |

---

## 🤖 AI & Translation Engine

### Translation Provider Architecture

```
TranslationProvider (Interface)
    └── PrototypeTranslationProvider
            ├── 1. Exact Match: Curated dictionary (14 entries × 4 languages)
            ├── 2. Partial Match: Keyword-based dictionary lookup
            ├── 3. Mock Translations: Pre-seeded database records
            └── 4. Fallback: Smart prototype translation with language tagging
```

**Supported Languages:**

| Code | Language | Script | Translation | STT | TTS | Offline |
|------|----------|--------|:-----------:|:---:|:---:|:-------:|
| `hi` | Hindi | Devanagari | ✅ | ✅ | ✅ | ✅ |
| `sat` | Santhali | Ol Chiki (ᱚᱞ ᱪᱤᱠᱤ) | ✅ | ✅ | ✅ | ✅ |
| `hoc` | Ho | Warang Citi | ✅ | ❌ | ❌ | ✅ |
| `unr` | Mundari | Devanagari/Latin | ✅ | ❌ | ❌ | ✅ |
| `en` | English | Latin | ✅ | ✅ | ✅ | ✅ |

### Content Generation Provider

```
ContentGenerationProvider (Interface)
    └── PrototypeContentProvider
            ├── Lesson Generation: Template + context-aware bilingual content
            ├── Worksheet Generation: Question type templates with bilingual prompts
            ├── Flashcard Generation: Category-mapped vocabulary with pronunciation
            └── Assessment Generation: FLN-aligned bilingual MCQs with explanations
```

> **Note:** The prototype providers produce high-quality, educationally sound content without requiring external AI API keys. When production AI services (e.g., Gemini) are integrated, these providers serve as the fallback layer.

---

## 🔐 Authentication Flow

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Client     │     │   Backend    │     │   MongoDB   │
└──────┬───────┘     └──────┬───────┘     └──────┬──────┘
       │ POST /api/auth/login              │
       │ { email, password }               │
       ├──────────────────────►│            │
       │                      │ findOne()   │
       │                      ├────────────►│
       │                      │◄────────────┤ User doc
       │                      │             │
       │                      │ bcrypt.compare()
       │                      │             │
       │                      │ jwt.sign()  │
       │◄─────────────────────┤             │
       │ { user, token }      │             │
       │                      │             │
       │ Store token in       │             │
       │ localStorage         │             │
       │                      │             │
       │ GET /api/lessons      │            │
       │ Authorization:        │            │
       │ Bearer <token>        │            │
       ├──────────────────────►│            │
       │                      │ verifyToken │
       │                      │ findById()  │
       │                      ├────────────►│
       │                      │◄────────────┤
       │◄─────────────────────┤             │
       │ { data: [...] }      │             │
```

**Security Features:**
- 🔒 **bcrypt** password hashing (6 salt rounds)
- 🎫 **JWT** tokens with configurable expiry (default: 7 days)
- 🛡 **Helmet** HTTP security headers
- ⏱ **Rate limiting** on sensitive endpoints (login: 10/15min, translate: 30/min, speech: 20/min)
- 🔍 **Zod validation** for environment variables
- 📝 **Pino structured logging** for audit trails
- 🚫 **CORS** configured for development origins

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **MongoDB** running locally or a MongoDB Atlas connection string
- **npm** ≥ 9.x

### 1. Clone the Repository

```bash
git clone https://github.com/ankushkumarake1234/AwaazSetu.git
cd AwaazSetu
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd Backend
npm install
cd ..
```

### 4. Configure Environment Variables

```bash
cp Backend/.env.example Backend/.env
```

Edit `Backend/.env` with your values:

```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/palash
JWT_SECRET=your-secure-secret-key-change-this
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

> ⚠️ **macOS Users:** Use port `5001` (not `5000`) — port 5000 is reserved by AirPlay on macOS.

### 5. Seed the Database

```bash
npm run seed:backend
```

This populates MongoDB with:
- 1 demo teacher account (`sunita.sharma@gov.in` / `password123`)
- 5 language definitions (Hindi, Santhali, Ho, Mundari, English)
- 3 bilingual lesson plans
- 3 bilingual worksheets
- 3 flashcard sets (with Ol Chiki script)
- 3 curriculum items
- 3 assessment sets
- 8 curated translation pairs
- 6 offline resource manifests

### 6. Start the Backend

```bash
npm run dev:backend
```

The backend will start on `http://localhost:5001`.

### 7. Start the Frontend

In a new terminal:

```bash
npm run dev
```

The frontend will start on `http://localhost:5173`.

### 8. Open in Browser

Visit **http://localhost:5173** — the app will auto-authenticate with the demo teacher account.

---

## 🔧 Environment Variables

| Variable | Required | Default | Description |
|----------|:--------:|---------|-------------|
| `PORT` | ✅ | `5000` | Backend server port (use `5001` on macOS) |
| `NODE_ENV` | ❌ | `development` | Environment mode |
| `MONGODB_URI` | ✅ | – | MongoDB connection string |
| `JWT_SECRET` | ✅ | – | Secret key for JWT signing |
| `JWT_EXPIRES_IN` | ❌ | `7d` | Token expiry duration |
| `FRONTEND_URL` | ✅ | – | Frontend URL for CORS |
| `AI_API_KEY` | ❌ | – | AI content generation API key |
| `GEMINI_API_KEY` | ❌ | – | Google Gemini API key |
| `TRANSLATION_API_KEY` | ❌ | – | Translation service API key |
| `STT_API_KEY` | ❌ | – | Speech-to-Text API key |
| `TTS_API_KEY` | ❌ | – | Text-to-Speech API key |
| `STORAGE_PATH` | ❌ | `./uploads` | File storage directory |

> **Note:** AI/Translation/Speech API keys are **optional**. The app uses built-in prototype providers that deliver high-quality FLN content without external services.

---

## 📜 Available Scripts

### Root (Frontend)

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `npm run dev` | Start Vite dev server on `:5173` |
| `build` | `npm run build` | TypeScript check + Vite production build |
| `preview` | `npm run preview` | Preview production build |
| `lint` | `npm run lint` | Run OxLint |
| `dev:backend` | `npm run dev:backend` | Start backend with nodemon |
| `seed:backend` | `npm run seed:backend` | Seed MongoDB with demo data |
| `build:backend` | `npm run build:backend` | Compile backend TypeScript |

### Backend (`Backend/`)

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `npm run dev` | Start with nodemon (hot-reload) |
| `build` | `npm run build` | Compile TypeScript to `dist/` |
| `start` | `npm run start` | Run compiled production build |
| `seed` | `npm run seed` | Seed database with demo data |
| `test` | `npm run test` | Run Jest test suite |

---

## 📖 Research & References

### Educational Policy & Pedagogy

| Source | Relevance |
|--------|-----------|
| [NEP 2020 — Ministry of Education, India](https://www.education.gov.in/nep/about-nep) | Mandates mother-tongue instruction for Classes 1–5 |
| [NIPUN Bharat (FLN Mission)](https://nipunbharat.education.gov.in/) | Defines FLN competency benchmarks used in curriculum mapping |
| [UNESCO — *If You Don't Understand, How Can You Learn?*](https://en.unesco.org/gem-report/report/2016/education-people-and-planet) | Research on mother-tongue-based multilingual education (MT-MLE) |

### Language & Script Resources

| Source | Relevance |
|--------|-----------|
| [Ol Chiki Script (Unicode Block)](https://unicode.org/charts/PDF/U1C50.pdf) | Santhali script reference for rendering ᱥᱟᱱᱛᱟᱲᱤ text |
| [Ethnologue — Santhali Language](https://www.ethnologue.com/language/sat/) | Language classification and speaker population data |
| [Jharkhand State Education Policy](https://jharkhand.gov.in/) | State-level tribal language education directives |

### Technology References

| Source | Relevance |
|--------|-----------|
| [React 19 Documentation](https://react.dev/) | Frontend framework reference |
| [Vite Documentation](https://vite.dev/) | Build tool documentation |
| [Mongoose 9.x Docs](https://mongoosejs.com/docs/) | MongoDB ODM reference |
| [Express 5.x](https://expressjs.com/) | Backend framework |
| [Zustand](https://docs.pmnd.rs/zustand/getting-started/introduction) | State management library |

---

## 🤝 Contributing

We welcome contributions, especially from:
- **Native Santhali, Ho, or Mundari speakers** for translation validation
- **FLN education experts** for curriculum alignment
- **Frontend/Backend developers** for feature development
- **UI/UX designers** for improving the teacher experience

### How to Contribute

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Translation Contributors Needed

If you are a native speaker of any Scheduled Tribe language in India, we need your help to:
- Validate existing translations for accuracy
- Add new classroom vocabulary entries
- Review pronunciation guides
- Provide cultural context for educational content

---

## 📄 License

This project is licensed under the **ISC License** — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <b>Built with ❤️ for India's tribal children</b><br/>
  <i>ᱡᱚᱦᱟᱨ — Johar — नमस्ते</i><br/><br/>
  <a href="https://github.com/ankushkumarake1234/AwaazSetu">⭐ Star this repo if you find it useful!</a>
</p>
