# 🏢 Alzato Overseas — Web Portal & Lead Management System

> **Client Engagement Deliverable**  
> Developed for **The HOCH (Color Sky Technologies)**, Hyderabad  
> **Client:** Alzato Overseas (Study-Abroad & Visa Consultancy)  
> **Author / Developer:** Velpula Harika (UI/Frontend Developer)  

---

## 💼 Corporate Project Context

> **Note on Project Origin:**  
> This project is a **commercial client deliverable developed at The HOCH (operating under Color Sky Technologies)** for their client **Alzato Overseas**. It is **not a college/classroom exercise or academic project**. All design tokens, workflow logic, lead capture modules, and CRM integration requirements were built to professional company standards as part of a live industry assignment.

---

## 📌 Project & Company Metadata

| Field | Production Details |
| :--- | :--- |
| **Developer** | **Velpula Harika** |
| **Designation** | **UI/Frontend Developer** |
| **Company** | **The HOCH (Color Sky Technologies)**, Hyderabad, Telangana |
| **Admin Office** | Flat No. 101, Sripathi Enclave, Indira Park Road, RTC Cross Road, Hyderabad – 500020 |
| **Client** | **Alzato Overseas** (Study Abroad & Visa Consultancy, Est. 2013) |
| **Industry Mentor / Supervisor** | Srinivas (Project Lead, The HOCH) |
| **Official Website** | [thehoch.in](https://thehoch.in) |
| **Offer Letter Reference** | `HO/HR/HYD/0046-A` |
| **Engagement Term** | September 2026 – February 2027 |

---

## 🌟 Client Requirements & Project Scope

**The HOCH** was contracted by **Alzato Overseas** to revamp their digital lead acquisition funnel and student portal. As UI/Frontend Developer on this project, I was responsible for:

1. **Brand Identity & Creative Translation:** Translating the client's established branding, the *"What is Alzato?"* campaign assets, and the brand tagline (*"Alzato is not just a Consultancy, it's a bridge between your dream and destination"*) into modern web standards using the Poppins typeface and Alzato's warm orange (`#E85D04`) & cream (`#FFFDF9`) palette.
2. **Interactive Student Self-Service Modules:** Building a responsive university and course explorer with multi-criteria filtering and a real-time eligibility assessment wizard.
3. **Internal Counselor CRM / Lead Tracking System:** Implementing an internal management dashboard module for The HOCH and Alzato counseling teams to track, filter, update, and export student consultation leads.

---

## 🚀 Key Modules & Implemented Features

### 1. 🔍 Global University & Course Discovery Explorer
* Real-time search across recognized global universities and programs.
* Multi-criteria filtering by:
  * **Country:** United States 🇺🇸, United Kingdom 🇬🇧, Canada 🇨🇦, Australia 🇦🇺, Germany 🇩🇪.
  * **Degree Level:** Master's (MS/MBA), Bachelor's (BS), Doctorate (PhD).
  * **Tuition Fee Slider:** Dynamic budget cutoff filter ranging from $10,000 to $60,000/year.
* Dynamic card generation showing tuition, course length, intake seasons, and minimum IELTS requirements.

### 2. 🧮 Interactive 4-Step Eligibility & Visa Assessment Calculator
* **Step 1:** Destination country and program level.
* **Step 2:** Undergrad GPA / percentage and backlog records.
* **Step 3:** Standardized English tests (IELTS, TOEFL, Duolingo).
* **Step 4:** Professional work experience and financial capacity.
* **Algorithm-Driven Results Engine:** Computes Academic Fit %, Language Competence %, and Visa Approval Index, categorizing the candidate into *High Probability*, *Moderate*, or *Conditional*, and recommending top-matched universities.

### 3. 📊 Counselor Lead Administration Dashboard (The HOCH Internal System)
* Live tracking table of student consultation inquiries.
* Status workflow management: `New` ➔ `Contacted` ➔ `In Review` ➔ `Visa Approved`.
* Real-time KPI summary cards (Total inquiries, pending follow-ups, average score, country demand breakdown).
* Client-side search and status pill filter.
* **Export to CSV:** Allows counselors to export lead lists directly for CRM tracking.

### 4. 📝 Consultation Booking Modal with Client-Side Validation
* Modal dialog with backdrop blur and smooth entrance animation.
* Robust form validation:
  * Full Name check.
  * Regex email validation (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`).
  * 10-digit mobile contact number verification.
* Instant addition of new bookings into the counselor database with `localStorage` persistence.
* Non-blocking Toast notification system.

---

## 🛠️ Technology Stack

* **Frontend Architecture:** Semantic HTML5, Modern CSS3 (Custom Variables, Flexbox, CSS Grid, Responsive Breakpoints), Modern JavaScript (ES6+ Modules, DOM API, LocalStorage API).
* **Typography & Design System:** Google Fonts (*Poppins*), Custom Micro-interactions & CSS Transitions.
* **Architecture:** Mobile-First Responsive Design, Component-Oriented Scripting.
* **Version Control:** Git & GitHub.

---

## 💻 How to Run Locally

### Option 1: Direct Browser Launch
Simply double-click `index.html` or open it with Google Chrome, Firefox, or Safari.

### Option 2: Using Python Local Server
Open your terminal in this repository folder and run:

```bash
# Using Python 3
python3 -m http.server 3000
```
Then navigate to: **`http://localhost:3000`**

### Option 3: Using VS Code Live Server
Right-click on `index.html` in VS Code and select **"Open with Live Server"**.

---

## 📂 Project Directory Structure

```
alzato-overseas-portal/
├── index.html              # Production HTML5 web portal
├── css/
│   └── style.css           # Responsive stylesheet with Alzato & The HOCH design system
├── js/
│   ├── data.js             # University courses & initial student leads dataset
│   └── app.js              # Application controller, calculator logic & form validation
└── README.md               # Technical documentation & corporate context
```

---

## 🎯 Technical Highlights & Architecture Notes

### Client-Side State Management & Persistence
* Student inquiry submissions and counselor status updates are dynamically managed in JavaScript and persisted using the browser's `localStorage` API.
* Submitting a consultation generates a unique client tracking ID (e.g., `ALZ-106`) and refreshes the counselor CRM view instantly without page reloads.

### Multi-Factor Weighted Scoring Engine
* The eligibility calculator uses a multi-factor weighted scoring algorithm:
  $$\text{Visa Index} = (\text{Academic Fit} \times 0.45) + (\text{Language Score} \times 0.40) + \text{Experience Bonus} - \text{Backlog Penalty}$$
* Based on the index, the interface renders customized advice and filters matched university recommendations.

### Mobile-First Responsive Breakpoints
* Responsive layouts engineered using CSS Grid and Flexbox with CSS custom properties. Media queries at `992px` and `768px` adapt the interface from desktop widescreen down to mobile handheld viewports.

---

## 📄 Ownership & Attribution
Developed and maintained as part of client solutions delivery by **The HOCH (Color Sky Technologies)**, Hyderabad, India.  
All brand assets, trademarks, and campaigns for *Alzato Overseas* belong to their respective owners.  
© 2026–2027 The HOCH (Color Sky Technologies) • UI/Frontend Development by Velpula Harika.
