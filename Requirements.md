Perfect — since your concept for **Wish Yo Buddy** is finalized 🎉 and you already have wireframes, what you need now is a **Developer Project Plan** (a blueprint for Cursor or any dev team) that includes:

* the **app overview**,
* **technical structure**,
* **feature breakdown**,
* **milestones**,
* and **handoff instructions**.

Here’s a comprehensive version of that plan (tailored for **React Native + Expo + Supabase**) 👇

---

# **📱 Wish Yo Buddy — Development Plan (for Cursor)**

### **1. App Overview**

**Wish Yo Buddy** is an AI-powered reminder app that helps users remember birthdays, anniversaries, and special events — and automatically generates smart, personalized wishes that can be shared with one tap on WhatsApp or any messenger.

---

## **2. Tech Stack**

### **Frontend**

* **Framework:** React Native (Expo)
* **State Management:** Zustand or Redux Toolkit
* **Navigation:** React Navigation v6
* **UI Library:** Native Base / React Native Paper
* **Icons:** Expo Vector Icons
* **Notifications:** Expo Notifications API
* **AI Integration:** REST call to OpenAI API (GPT-4 or GPT-3.5-turbo)

### **Backend**

* **Platform:** Supabase

  * **Auth:** Supabase Auth (Google, Apple, Email)
  * **Database:** Supabase Postgres
  * **Storage:** Supabase Storage (optional for profile images)
  * **Edge Functions:** For AI calls, reminders, and notification scheduling

---

## **3. App Architecture**

**Architecture Style:**

* Modular component-based design.
* Supabase as backend with real-time sync via Supabase subscriptions.
* Serverless AI function hosted on Supabase Edge or Vercel.

**Structure Example:**

```
/src
  /components
  /screens
  /hooks
  /contexts
  /services
  /utils
  /assets
  App.tsx
```

---

## **4. Core Features Breakdown**

### **Phase 1 – MVP (Core Features)**

**Duration:** 8–10 weeks

| Module                         | Description                                                                               | Deliverables                                                                                              |
| ------------------------------ | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **1. Auth & Onboarding**       | Implement Google/Apple sign-in via Supabase Auth. <br> Mandatory login before app access. | Login screen, Auth flow, User data sync                                                                   |
| **2. Contact Access & Search** | Ask for permission when user clicks “Search Contact.”                                     | Search bar, contact picker modal                                                                          |
| **3. Event Creation Flow**     | Create events (Birthday, Anniversary, Custom).                                            | Form with toggles, partner/children linking, custom colors (Gold/Silver/Bronze), and a text box for notes |
| **4. Event Card UI**           | Create dynamic cards.                                                                     | Cards sorted by next event, color-coded by type                                                           |
| **5. Local Notifications**     | Notify users 3 days before, 1 day before, and same day morning.                           | Local notification scheduling with Expo                                                                   |
| **6. Supabase Integration**    | Save all user event data.                                                                 | Tables for users, events, and relationships                                                               |

---

### **Phase 2 – AI Integration**

**Duration:** 6–8 weeks

| Module                       | Description                                                                             | Deliverables                   |
| ---------------------------- | --------------------------------------------------------------------------------------- | ------------------------------ |
| **1. AI Message Generation** | Edge Function that takes: name, event, relationship, age, and note → returns wish text. | REST endpoint `/generate-wish` |
| **2. Tone Selection**        | UI toggle for tone (funny, cozy, professional, loving, etc.).                           | Drop-down + regenerate button  |
| **3. One-Tap Share**         | Integrate deep links for WhatsApp, SMS, Telegram.                                       | Share buttons on card          |
| **4. Caching Wishes**        | Save AI results per event to avoid repeated API cost.                                   | Event record caching logic     |

---

### **Phase 3 – Smart Enhancements**

**Duration:** 8–10 weeks

| Module                           | Description                                                     | Deliverables                           |
| -------------------------------- | --------------------------------------------------------------- | -------------------------------------- |
| **1. Calendar View**             | Add monthly event overview.                                     | Calendar component                     |
| **2. Event Insights (Basic AI)** | “It’s their 5th anniversary,” “You’ve known them for 10 years.” | Server-side function + display in card |
| **3. Cloud Sync**                | Multi-device sync via Supabase real-time updates.               | Subscription-based sync                |
| **4. Group Notifications**       | Push “3 birthdays this week” summary.                           | Aggregated push notification function  |

---

## **5. Supabase Database Schema**

### **Tables**

#### `users`

| Column     | Type      | Description   |
| ---------- | --------- | ------------- |
| id         | uuid      | Primary key   |
| name       | text      | Display name  |
| email      | text      | Email address |
| created_at | timestamp | Signup date   |

#### `events`

| Column            | Type      | Description                         |
| ----------------- | --------- | ----------------------------------- |
| id                | uuid      | Primary key                         |
| user_id           | uuid      | FK → users                          |
| name              | text      | Person’s name                       |
| contact_id        | text      | Phone contact reference             |
| event_type        | text      | birthday / anniversary / custom     |
| date              | date      | Event date                          |
| relationship      | text      | Family / Friend / Coworker / Other  |
| partner_name      | text      | Optional                            |
| partner_dob       | date      | Optional                            |
| color             | text      | Blue / Red / Gold / Silver / Bronze |
| notes             | text      | Free text box input                 |
| anniversary_count | int       | For anniversaries                   |
| created_at        | timestamp | Timestamp                           |

#### `children`

| Column   | Type | Description   |
| -------- | ---- | ------------- |
| id       | uuid | Primary key   |
| event_id | uuid | FK → events   |
| name     | text | Child name    |
| dob      | date | Date of birth |

---

## **6. AI Integration Logic**

**API Flow:**

1. When user clicks “Generate Wish” →
   App sends `{name, event_type, relationship, age, notes, tone}` to Edge Function.
2. Edge Function calls **OpenAI GPT-4-mini API** (or Gemini 1.5 Flash).
3. Response stored in Supabase event record.
4. User can:

   * Tap regenerate
   * Tap copy
   * Tap WhatsApp/SMS icons

**Prompt Example:**

> “Generate a short, warm {tone} {event_type} message for {name}, who is a {relationship}, turning {age}. Include 1 emoji.”

---

## **7. Deliverables to Cursor**

### **Files to Upload**

1. Wireframes (PNG, Figma, or PDF)
2. This project plan (Markdown or Notion link)
3. Supabase schema (SQL or .json export)
4. API key placeholders (for Supabase + OpenAI)
5. Sample mock data for testing (contacts.json)

### **Expected Output from Cursor**

* React Native project setup (Expo)
* Supabase integration
* Navigation + Auth flow
* Contact picker screen
* Event creation screen
* Card display & sorting
* Notification scheduler
* AI Edge Function endpoint

---

## **8. Timeline Summary**

| Phase                      | Duration   | Deliverables             |
| -------------------------- | ---------- | ------------------------ |
| **Phase 1 (MVP)**          | 8–10 weeks | Core app, no AI          |
| **Phase 2 (AI)**           | 6–8 weeks  | AI Wishes + Share        |
| **Phase 3 (Enhancements)** | 8–10 weeks | Calendar, Insights, Sync |
| **Total**                  | ~6 months  | Full release             |

---

## **9. Handoff Instructions**

* All environment variables (Supabase URL, Keys, OpenAI API) should be stored in `.env`.
* Commit code to GitHub with separate branches per feature (auth, event, AI).
* Cursor can use **Expo Go** for live testing and **Supabase dashboard** for backend management.
* QA via **TestFlight (iOS)** and **Play Console (Android Beta)**.

---