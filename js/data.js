/**
 * ALZATO OVERSEAS - Sample Dataset & Models
 * Provides verified university courses and student inquiry records.
 */

const UNIVERSITIES_DATA = [
  {
    id: 1,
    name: "Northeastern University",
    location: "Boston, Massachusetts",
    country: "USA",
    flag: "🇺🇸",
    degree: "Master's",
    program: "M.S. in Computer Science & Artificial Intelligence",
    duration: "2 Years",
    intake: "Fall / Spring",
    tuition: 38000,
    ieltsCutoff: 6.5,
    minGpa: 3.0,
    badgeClass: "usa"
  },
  {
    id: 2,
    name: "University of Texas at Arlington",
    location: "Arlington, Texas",
    country: "USA",
    flag: "🇺🇸",
    degree: "Master's",
    program: "M.S. in Information Systems & Data Analytics",
    duration: "2 Years",
    intake: "Fall / Spring",
    tuition: 26000,
    ieltsCutoff: 6.5,
    minGpa: 2.8,
    badgeClass: "usa"
  },
  {
    id: 3,
    name: "University of Birmingham",
    location: "Birmingham, England",
    country: "UK",
    flag: "🇬🇧",
    degree: "Master's",
    program: "M.Sc. in Advanced Computer Science",
    duration: "1 Year",
    intake: "September / January",
    tuition: 28500,
    ieltsCutoff: 6.5,
    minGpa: 3.0,
    badgeClass: "uk"
  },
  {
    id: 4,
    name: "University of Hertfordshire",
    location: "Hatfield, Hertfordshire",
    country: "UK",
    flag: "🇬🇧",
    degree: "Bachelor's",
    program: "B.Sc. (Hons) Software Engineering with Placement",
    duration: "3 - 4 Years",
    intake: "September / January",
    tuition: 18000,
    ieltsCutoff: 6.0,
    minGpa: 2.5,
    badgeClass: "uk"
  },
  {
    id: 5,
    name: "Concordia University",
    location: "Montreal, Quebec",
    country: "Canada",
    flag: "🇨🇦",
    degree: "Master's",
    program: "Master of Applied Computer Science (MApCompSc)",
    duration: "2 Years",
    intake: "Fall / Winter",
    tuition: 24000,
    ieltsCutoff: 6.5,
    minGpa: 3.0,
    badgeClass: "canada"
  },
  {
    id: 6,
    name: "University of Windsor",
    location: "Windsor, Ontario",
    country: "Canada",
    flag: "🇨🇦",
    degree: "Master's",
    program: "Master of Applied Computing (MAC)",
    duration: "16 Months",
    intake: "May / September",
    tuition: 22000,
    ieltsCutoff: 6.5,
    minGpa: 2.8,
    badgeClass: "canada"
  },
  {
    id: 7,
    name: "University of Melbourne",
    location: "Melbourne, Victoria",
    country: "Australia",
    flag: "🇦🇺",
    degree: "Master's",
    program: "Master of Information Technology",
    duration: "2 Years",
    intake: "February / July",
    tuition: 42000,
    ieltsCutoff: 7.0,
    minGpa: 3.2,
    badgeClass: "australia"
  },
  {
    id: 8,
    name: "Technical University of Munich (TUM)",
    location: "Munich, Bavaria",
    country: "Germany",
    flag: "🇩🇪",
    degree: "Master's",
    program: "M.Sc. in Informatics & Software Systems",
    duration: "2 Years",
    intake: "Winter / Summer",
    tuition: 12000,
    ieltsCutoff: 6.5,
    minGpa: 3.2,
    badgeClass: "germany"
  }
];

const INITIAL_LEADS_DATA = [
  {
    id: "ALZ-101",
    name: "Rohan Varma",
    email: "rohan.v@gmail.com",
    phone: "+91 98480 11223",
    country: "USA",
    program: "M.S. in Computer Science",
    score: "92%",
    status: "Visa Approved",
    date: "2026-11-20"
  },
  {
    id: "ALZ-102",
    name: "Pooja Reddy",
    email: "pooja.reddy99@yahoo.com",
    phone: "+91 99887 76655",
    country: "UK",
    program: "M.Sc. Data Science",
    score: "85%",
    status: "In Review",
    date: "2026-11-22"
  },
  {
    id: "ALZ-103",
    name: "Siddharth Rao",
    email: "siddharth.rao@outlook.com",
    phone: "+91 94401 23456",
    country: "Canada",
    program: "PG Diploma Cloud Ops",
    score: "78%",
    status: "Contacted",
    date: "2026-11-24"
  },
  {
    id: "ALZ-104",
    name: "Ananya Sharma",
    email: "ananya.s@gmail.com",
    phone: "+91 87900 44556",
    country: "Australia",
    program: "Master of IT",
    score: "88%",
    status: "New",
    date: "2026-11-25"
  },
  {
    id: "ALZ-105",
    name: "Vikram Kulkarni",
    email: "vikram.k@gmail.com",
    phone: "+91 91234 56789",
    country: "Germany",
    program: "M.Sc. Automotive Tech",
    score: "80%",
    status: "Contacted",
    date: "2026-11-25"
  }
];
