# 🎓 Alzato Overseas — Web Portal & Lead Management System

An interactive, responsive frontend web application developed as part of the **UI/Frontend Developer Internship** at **The HOCH (Color Sky Technologies)** for the client **Alzato Overseas** (Study-Abroad & Visa Consultancy).

---

## 📌 Project & Academic Metadata

| Field | Details |
| :--- | :--- |
| **Student / Developer** | **Velpula Harika** |
| **Roll Number** | **2303A510I0** |
| **Institution** | **SR University**, Department of Computer Science and Engineering / School of CS & AI |
| **Company** | **The HOCH (Color Sky Technologies)**, Hyderabad, Telangana |
| **Internship Duration** | 1 September 2026 – 28 February 2027 (6 Months) |
| **Industry Mentor** | Srinivas (The HOCH) |
| **Faculty Mentor** | Dr. Rajesh Bingu (SR University) |
| **Offer Letter Ref.** | `HO/HR/HYD/0046-A` |

---

## 🌟 Overview & Internship Connection

During my internship at **The HOCH**, I was tasked with establishing the digital presence for **Alzato Overseas**, an established overseas education consultancy founded in 2013. 

1. **Phase 1 (Visual Identity & Graphic Design):** Designed campaign creatives including the official poster *"What is Alzato?"* featuring the brand slogan:  
   > *"Alzato is not just a Consultancy, it's a bridge between your dream and destination."*
2. **Phase 2 (Frontend Web Development):** Converted the design requirements and brand guidelines (Poppins typeface, warm orange `#E85D04` and cream `#FFFDF9` color palette) into a high-performance, accessible, and responsive web portal equipped with student self-service tools and an internal lead tracker for counselors.

---

## 🚀 Key Modules & Features

### 1. 🔍 Course & University Discovery Explorer
* Real-time search by University Name, Location, or Degree Program.
* Multi-criteria filtering by:
  * **Country:** USA 🇺🇸, UK 🇬🇧, Canada 🇨🇦, Australia 🇦🇺, Germany 🇩🇪.
  * **Degree Level:** Master's (MS/MBA), Bachelor's (BS), PhD.
  * **Tuition Fee Slider:** Instant budget cutoff filter up to $60,000/year.
* Dynamic card generation showing tuition, course length, intake seasons, and minimum IELTS requirements.

### 2. 🧮 Interactive 4-Step Eligibility & Visa Assessment Calculator
* **Step 1:** Destination country and program level.
* **Step 2:** Undergrad GPA / percentage and backlog records.
* **Step 3:** Standardized English tests (IELTS, TOEFL, Duolingo).
* **Step 4:** Professional work experience and financial capacity.
* **Algorithm-Driven Results View:** Computes Academic Fit %, Language Competence %, and Visa Approval Index, categorizing the candidate into *High Probability*, *Moderate*, or *Conditional*, and recommending top-matched universities.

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

* **Frontend:** HTML5 (Semantic), CSS3 (Custom Variables, Flexbox, CSS Grid, Media Queries), Modern JavaScript (ES6+ Modules, DOM API, LocalStorage API).
* **Typography & Styling:** Google Fonts (*Poppins*), Custom Micro-interactions & CSS Animations.
* **Architecture:** Mobile-First Responsive Design, Component-Oriented Scripting.
* **Version Control:** Git & GitHub.

---

## 💻 How to Run Locally

### Option 1: Direct Browser Launch
Simply double-click `index.html` or open it with Google Chrome, Firefox, or Safari.

### Option 2: Using Python Local Server (Recommended for Defense Viva)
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
├── index.html              # Main HTML5 application structure
├── css/
│   └── style.css           # Responsive stylesheet with Alzato brand system
├── js/
│   ├── data.js             # University courses & initial student leads dataset
│   └── app.js              # Application controller, calculator logic & form validation
└── README.md               # Project documentation & viva defense notes
```

---

## 🎯 Viva Defense & Examiner Q&A Cheat Sheet

### Q1: How does this project reflect your role as a UI/Frontend Developer Intern?
> *"My internship at The HOCH bridged design and development. I began by designing the brand creative ('What is Alzato?' poster) adhering to Alzato's warm orange and cream identity with the Poppins font. I then transitioned into frontend engineering, implementing the responsive website, building the multi-step eligibility calculator, and creating an internal counselor lead tracking dashboard."*

### Q2: How did you implement the Eligibility Calculator algorithm?
> *"The calculator evaluates candidate profiles through weighted parameters: academic GPA accounts for 45%, English exam scores account for 40%, and relevant work experience provides an additional boost of up to 15%. Backlogs apply an adjustment penalty. Based on the calculated visa probability index, the tool categorizes profiles and dynamically suggests matching universities from our dataset."*

### Q3: How is data managed and persisted?
> *"User consultation bookings and lead status updates are managed dynamically in JavaScript and persisted using the browser's `localStorage` API. When a user submits a consultation request, client-side validation executes, a unique lead reference is generated (e.g., `ALZ-106`), and the counselor table immediately updates without requiring a full page reload."*

### Q4: How is mobile responsiveness handled?
> *"I implemented a mobile-first responsive layout utilizing CSS Grid and Flexbox with CSS custom properties. Media queries at `992px` and `768px` breakpoints reorganize the university cards, collapse the navigation bar into a toggleable hamburger menu, and adapt the calculator wizard for seamless handheld usage."*

---

## 📄 License & Attribution
Developed for the final defense viva at **SR University** in partial fulfillment of the **B.Tech (CSE)** degree program.  
© 2026–2027 Velpula Harika • The HOCH (Color Sky Technologies).
