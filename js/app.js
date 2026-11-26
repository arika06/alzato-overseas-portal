/**
 * ALZATO OVERSEAS - Interactive Application Logic
 * Implements Course Explorer, Dynamic Calculator, Lead Management, and Form Validation.
 * Author: Velpula Harika (Roll No: 2303A510I0)
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initUniversityExplorer();
  initEligibilityCalculator();
  initLeadManagement();
  initConsultationModal();
});

/* ==========================================================================
   1. Navigation & Mobile Drawer
   ========================================================================== */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });

    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
      });
    });
  }
}

/* ==========================================================================
   2. Course & University Discovery Explorer
   ========================================================================== */
function initUniversityExplorer() {
  const container = document.getElementById("universitiesContainer");
  const searchInput = document.getElementById("searchQuery");
  const countrySelect = document.getElementById("countryFilter");
  const degreeSelect = document.getElementById("degreeFilter");
  const budgetRange = document.getElementById("maxBudget");
  const budgetValue = document.getElementById("budgetValue");
  const resultsCount = document.getElementById("resultsCount");
  const resetBtn = document.getElementById("resetFiltersBtn");

  if (!container) return;

  function renderUniversities(list) {
    container.innerHTML = "";
    if (list.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; background: #FFF; border-radius: 12px; border: 1px dashed var(--border-color);">
          <p style="font-size: 1.1rem; color: var(--text-muted); margin-bottom: 0.5rem;">No universities found matching your filter criteria.</p>
          <button class="btn btn-outline btn-sm" id="emptyResetBtn">Reset All Filters</button>
        </div>
      `;
      document.getElementById("emptyResetBtn")?.addEventListener("click", resetFilters);
      if (resultsCount) resultsCount.textContent = "Showing 0 universities";
      return;
    }

    if (resultsCount) {
      resultsCount.textContent = `Showing ${list.length} ${list.length === 1 ? 'university' : 'universities'}`;
    }

    list.forEach(uni => {
      const card = document.createElement("div");
      card.className = "uni-card";
      card.innerHTML = `
        <div class="uni-card-header">
          <div>
            <h3 class="uni-name">${uni.name}</h3>
            <span class="uni-location">${uni.flag} ${uni.location}</span>
          </div>
          <span class="uni-badge ${uni.badgeClass}">${uni.country}</span>
        </div>
        <div class="uni-card-body">
          <div class="uni-program">${uni.program}</div>
          <div class="uni-specs">
            <div>
              <span>Degree:</span>
              <strong>${uni.degree}</strong>
            </div>
            <div>
              <span>Duration:</span>
              <strong>${uni.duration}</strong>
            </div>
            <div>
              <span>Intake:</span>
              <strong>${uni.intake}</strong>
            </div>
            <div>
              <span>IELTS Cutoff:</span>
              <strong>${uni.ieltsCutoff}</strong>
            </div>
          </div>
        </div>
        <div class="uni-card-footer">
          <div class="uni-fee">$${uni.tuition.toLocaleString()} <span>/ year</span></div>
          <button class="btn btn-outline btn-sm apply-btn" data-uniname="${uni.name}">Apply Now</button>
        </div>
      `;
      container.appendChild(card);
    });

    // Attach event to "Apply Now" buttons
    container.querySelectorAll(".apply-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const uniName = e.target.getAttribute("data-uniname");
        openModalWithPrefill(uniName);
      });
    });
  }

  function filterUniversities() {
    const query = searchInput.value.toLowerCase().trim();
    const country = countrySelect.value;
    const degree = degreeSelect.value;
    const maxBudget = parseInt(budgetRange.value, 10);

    const filtered = UNIVERSITIES_DATA.filter(uni => {
      const matchesQuery = !query || 
        uni.name.toLowerCase().includes(query) || 
        uni.program.toLowerCase().includes(query) || 
        uni.location.toLowerCase().includes(query);
      
      const matchesCountry = country === "all" || uni.country === country;
      const matchesDegree = degree === "all" || uni.degree === degree;
      const matchesBudget = uni.tuition <= maxBudget;

      return matchesQuery && matchesCountry && matchesDegree && matchesBudget;
    });

    renderUniversities(filtered);
  }

  function resetFilters() {
    searchInput.value = "";
    countrySelect.value = "all";
    degreeSelect.value = "all";
    budgetRange.value = 60000;
    budgetValue.textContent = "$60,000 / year";
    renderUniversities(UNIVERSITIES_DATA);
  }

  // Event Listeners
  searchInput.addEventListener("input", filterUniversities);
  countrySelect.addEventListener("change", filterUniversities);
  degreeSelect.addEventListener("change", filterUniversities);
  
  budgetRange.addEventListener("input", (e) => {
    budgetValue.textContent = `$${parseInt(e.target.value, 10).toLocaleString()} / year`;
    filterUniversities();
  });

  resetBtn.addEventListener("click", resetFilters);

  // Initial render
  renderUniversities(UNIVERSITIES_DATA);
}

/* ==========================================================================
   3. Interactive Eligibility & Visa Assessment Calculator
   ========================================================================== */
function initEligibilityCalculator() {
  const steps = [
    document.getElementById("calcStep1"),
    document.getElementById("calcStep2"),
    document.getElementById("calcStep3"),
    document.getElementById("calcStep4")
  ];
  const indicators = document.querySelectorAll(".step-indicator");
  const resultView = document.getElementById("calcResult");
  const computeBtn = document.getElementById("computeScoreBtn");
  const recalculateBtn = document.getElementById("recalculateBtn");
  const applyBtn = document.getElementById("applyWithProfileBtn");

  if (!steps[0]) return;

  function goToStep(stepNum) {
    steps.forEach((step, idx) => {
      step.classList.toggle("active", idx === (stepNum - 1));
    });
    resultView.style.display = "none";

    indicators.forEach((ind, idx) => {
      ind.classList.remove("active");
      if (idx + 1 === stepNum) {
        ind.classList.add("active");
      } else if (idx + 1 < stepNum) {
        ind.classList.add("completed");
      }
    });
  }

  document.querySelectorAll(".next-step-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const nextStep = parseInt(btn.getAttribute("data-next"), 10);
      goToStep(nextStep);
    });
  });

  document.querySelectorAll(".prev-step-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const prevStep = parseInt(btn.getAttribute("data-prev"), 10);
      goToStep(prevStep);
    });
  });

  if (computeBtn) {
    computeBtn.addEventListener("click", () => {
      // Gather inputs
      const country = document.getElementById("calcCountry").value;
      const rawGpa = parseFloat(document.getElementById("calcGpa").value) || 7.0;
      const backlogs = parseInt(document.getElementById("calcBacklogs").value, 10);
      const examType = document.getElementById("calcExamType").value;
      const examScore = parseFloat(document.getElementById("calcExamScore").value) || 6.5;
      const exp = parseInt(document.getElementById("calcExp").value, 10);

      // Normalize GPA to 10-scale
      let normalizedGpa = rawGpa > 10 ? rawGpa / 10 : rawGpa;

      // Scoring logic (academic score, language score, visa index)
      let academicScore = Math.min(100, Math.round((normalizedGpa / 10) * 100) - (backlogs * 5));
      let languageScore = 80;
      if (examType === "ielts") {
        languageScore = Math.min(100, Math.round((examScore / 9) * 100));
      } else if (examType === "toefl") {
        languageScore = Math.min(100, Math.round((examScore / 120) * 100));
      }

      let expBonus = Math.min(15, exp * 4);
      let visaIndex = Math.min(99, Math.round((academicScore * 0.45) + (languageScore * 0.4) + expBonus));

      // Display result view
      steps.forEach(s => s.classList.remove("active"));
      resultView.style.display = "block";

      const badge = document.getElementById("probabilityBadge");
      const title = document.getElementById("resultTitle");
      const summary = document.getElementById("resultSummary");
      const metricAcad = document.getElementById("metricAcademic");
      const metricLang = document.getElementById("metricLanguage");
      const metricVisa = document.getElementById("metricVisa");
      const uniList = document.getElementById("recommendedUniList");

      metricAcad.textContent = `${academicScore}%`;
      metricLang.textContent = `${languageScore}%`;
      metricVisa.textContent = `${visaIndex}%`;

      if (visaIndex >= 85) {
        badge.textContent = `High Probability (${visaIndex}%)`;
        badge.style.background = "#DCFCE7";
        badge.style.color = "#15803D";
        title.textContent = "High-Tier Admissions Match!";
        summary.textContent = `Your profile is strongly competitive for top-ranked universities in ${country} with high visa grant feasibility.`;
      } else if (visaIndex >= 70) {
        badge.textContent = `Moderate Probability (${visaIndex}%)`;
        badge.style.background = "#FEF3C7";
        badge.style.color = "#B45309";
        title.textContent = "Solid Candidate Profile";
        summary.textContent = `You meet admission criteria for reputed public institutions in ${country}. A well-crafted SOP will strengthen your chances.`;
      } else {
        badge.textContent = `Conditional Path (${visaIndex}%)`;
        badge.style.background = "#FEE2E2";
        badge.style.color = "#DC2626";
        title.textContent = "Pathway & Profile Boost Recommended";
        summary.textContent = `We recommend pre-master pathway programs or targeted retakes to maximize visa approval.`;
      }

      // Filter recommended universities for the chosen country
      const matches = UNIVERSITIES_DATA.filter(u => u.country === country).slice(0, 3);
      uniList.innerHTML = matches.map(u => `
        <li><strong>${u.name}</strong> — ${u.program} (Estimated: $${u.tuition.toLocaleString()}/yr)</li>
      `).join("");
    });
  }

  if (recalculateBtn) {
    recalculateBtn.addEventListener("click", () => {
      goToStep(1);
    });
  }

  if (applyBtn) {
    applyBtn.addEventListener("click", () => {
      openModalWithPrefill("Eligibility Calculator Assessment");
    });
  }
}

/* ==========================================================================
   4. Counselor & Lead Management System (The HOCH Internal Module)
   ========================================================================== */
function initLeadManagement() {
  const tableBody = document.getElementById("leadsTableBody");
  const searchInput = document.getElementById("leadSearchInput");
  const pills = document.querySelectorAll("#leadStatusFilters .pill");
  const totalCountEl = document.getElementById("totalLeadsCount");
  const pendingCountEl = document.getElementById("pendingLeadsCount");
  const refreshBtn = document.getElementById("refreshLeadsBtn");
  const exportBtn = document.getElementById("exportLeadsBtn");

  if (!tableBody) return;

  // Retrieve existing leads or set initial
  let leads = JSON.parse(localStorage.getItem("alzato_leads"));
  if (!leads || leads.length === 0) {
    leads = [...INITIAL_LEADS_DATA];
    localStorage.setItem("alzato_leads", JSON.stringify(leads));
  }

  let activeFilter = "all";

  function renderLeads() {
    const query = searchInput.value.toLowerCase().trim();

    const filtered = leads.filter(l => {
      const matchFilter = activeFilter === "all" || l.status === activeFilter;
      const matchQuery = !query || 
        l.name.toLowerCase().includes(query) || 
        l.email.toLowerCase().includes(query) || 
        l.country.toLowerCase().includes(query);
      return matchFilter && matchQuery;
    });

    tableBody.innerHTML = "";

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 2rem; color: var(--text-muted);">
            No applicant records match your search criteria.
          </td>
        </tr>
      `;
      return;
    }

    filtered.forEach(lead => {
      const row = document.createElement("tr");

      let badgeClass = "new";
      if (lead.status === "Contacted") badgeClass = "contacted";
      if (lead.status === "In Review") badgeClass = "in-review";
      if (lead.status === "Visa Approved") badgeClass = "approved";

      row.innerHTML = `
        <td><strong>${lead.name}</strong><br><small style="color:var(--text-light);">${lead.id}</small></td>
        <td>${lead.email}<br><small style="color:var(--text-muted);">${lead.phone}</small></td>
        <td>${lead.country}</td>
        <td>${lead.program}</td>
        <td><strong style="color:var(--primary-orange);">${lead.score}</strong></td>
        <td><span class="status-badge ${badgeClass}">${lead.status}</span></td>
        <td>
          <button class="btn btn-outline btn-sm status-toggle-btn" data-id="${lead.id}">Update</button>
        </td>
      `;
      tableBody.appendChild(row);
    });

    // Update KPI indicators
    if (totalCountEl) totalCountEl.textContent = leads.length;
    if (pendingCountEl) {
      const pendingCount = leads.filter(l => l.status === "New" || l.status === "In Review").length;
      pendingCountEl.textContent = pendingCount;
    }

    // Attach row button actions
    tableBody.querySelectorAll(".status-toggle-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        toggleLeadStatus(id);
      });
    });
  }

  function toggleLeadStatus(id) {
    const statuses = ["New", "Contacted", "In Review", "Visa Approved"];
    leads = leads.map(l => {
      if (l.id === id) {
        const nextIdx = (statuses.indexOf(l.status) + 1) % statuses.length;
        l.status = statuses[nextIdx];
        showToast(`Updated ${l.name}'s status to: ${l.status}`);
      }
      return l;
    });
    localStorage.setItem("alzato_leads", JSON.stringify(leads));
    renderLeads();
  }

  // Event Listeners for Dashboard
  searchInput.addEventListener("input", renderLeads);

  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      activeFilter = pill.getAttribute("data-filter");
      renderLeads();
    });
  });

  if (refreshBtn) {
    refreshBtn.addEventListener("click", () => {
      leads = JSON.parse(localStorage.getItem("alzato_leads")) || [...INITIAL_LEADS_DATA];
      renderLeads();
      showToast("Counselor database refreshed.");
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      exportToCsv(leads);
    });
  }

  renderLeads();
}

function exportToCsv(data) {
  let csv = "ID,Name,Email,Phone,Country,Program,Score,Status,Date\n";
  data.forEach(item => {
    csv += `"${item.id}","${item.name}","${item.email}","${item.phone}","${item.country}","${item.program}","${item.score}","${item.status}","${item.date || ''}"\n`;
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.setAttribute("href", url);
  a.setAttribute("download", `Alzato_Student_Leads_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast("Leads successfully exported as CSV.");
}

/* ==========================================================================
   5. Consultation Booking Modal & Validation
   ========================================================================== */
function initConsultationModal() {
  const modal = document.getElementById("consultationModal");
  const openBtn = document.getElementById("openConsultationModal");
  const closeBtn = document.getElementById("closeConsultationModal");
  const form = document.getElementById("consultationForm");

  if (!modal) return;

  function openModal() {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (openBtn) openBtn.addEventListener("click", openModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // Form Validation & Submission
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = document.getElementById("fullName");
      const emailInput = document.getElementById("emailAddr");
      const phoneInput = document.getElementById("phoneNum");
      const countryInput = document.getElementById("preferredCountry");
      const intakeInput = document.getElementById("intakeYear");
      const notesInput = document.getElementById("userNotes");

      let isValid = true;

      // Validate Name
      if (!nameInput.value.trim()) {
        document.getElementById("nameError").style.display = "block";
        isValid = false;
      } else {
        document.getElementById("nameError").style.display = "none";
      }

      // Validate Email (Regex)
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        document.getElementById("emailError").style.display = "block";
        isValid = false;
      } else {
        document.getElementById("emailError").style.display = "none";
      }

      // Validate Phone (At least 10 digits)
      const phoneDigits = phoneInput.value.replace(/\D/g, "");
      if (phoneDigits.length < 10) {
        document.getElementById("phoneError").style.display = "block";
        isValid = false;
      } else {
        document.getElementById("phoneError").style.display = "none";
      }

      if (!isValid) return;

      // Generate New Lead
      const newLead = {
        id: `ALZ-${Math.floor(100 + Math.random() * 900)}`,
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        country: countryInput.value,
        program: `${intakeInput.value} (${notesInput.value ? notesInput.value.slice(0, 20) : 'General'})`,
        score: "85%",
        status: "New",
        date: new Date().toISOString().split("T")[0]
      };

      // Save to localStorage
      let currentLeads = JSON.parse(localStorage.getItem("alzato_leads")) || [...INITIAL_LEADS_DATA];
      currentLeads.unshift(newLead);
      localStorage.setItem("alzato_leads", JSON.stringify(currentLeads));

      // Reset & Close
      form.reset();
      closeModal();
      showToast(`Thank you, ${newLead.name}! Your free consultation has been registered (Ref: ${newLead.id}).`);

      // Refresh Dashboard if visible
      initLeadManagement();
    });
  }
}

function openModalWithPrefill(notes) {
  const modal = document.getElementById("consultationModal");
  const notesField = document.getElementById("userNotes");
  if (notesField && notes) {
    notesField.value = `Interested in: ${notes}`;
  }
  if (modal) {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
}

/* ==========================================================================
   6. Toast Notifications
   ========================================================================== */
function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>✓</span> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(50px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
