/**
 * FITCLUB - GYM & FITNESS WEBSITE SCRIPT
 */

document.addEventListener("DOMContentLoaded", () => {
  // --- DOM Elements ---
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav__links .link a");
  const modal = document.getElementById("join-modal");
  const modalClose = document.getElementById("modal-close");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const planSelect = document.getElementById("member-plan");
  const joinForm = document.getElementById("join-form");
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");

  // ==========================================
  // 1. Mobile Menu Toggle
  // ==========================================
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      navMenu.classList.toggle("open");
      const icon = navToggle.querySelector("i");
      if (icon) {
        if (navMenu.classList.contains("open")) {
          icon.className = "ri-close-line";
        } else {
          icon.className = "ri-menu-4-line";
        }
      }
    });

    // Close mobile menu when clicking any nav link
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        const icon = navToggle.querySelector("i");
        if (icon) icon.className = "ri-menu-4-line";
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", (e) => {
      if (navMenu.classList.contains("open") && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navMenu.classList.remove("open");
        const icon = navToggle.querySelector("i");
        if (icon) icon.className = "ri-menu-4-line";
      }
    });
  }

  // ==========================================
  // 2. Precise Active Navigation on Scroll
  // ==========================================
  const sections = document.querySelectorAll("section[id]");
  function updateActiveNav() {
    const scrollPosition = window.pageYOffset + 200;
    let currentSectionId = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute("id");
      }
    });

    // If at top of the page
    if (window.pageYOffset < 100) {
      currentSectionId = "home";
    }

    if (currentSectionId) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSectionId}`) {
          link.classList.add("active");
        }
      });
    }
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // ==========================================
  // 3. Program Carousel Navigation
  // ==========================================
  const exploreGrid = document.getElementById("explore-grid");
  const progPrev = document.getElementById("prog-prev");
  const progNext = document.getElementById("prog-next");

  if (exploreGrid && progPrev && progNext) {
    progNext.addEventListener("click", () => {
      exploreGrid.scrollBy({ left: 320, behavior: "smooth" });
    });

    progPrev.addEventListener("click", () => {
      exploreGrid.scrollBy({ left: -320, behavior: "smooth" });
    });
  }

  // ==========================================
  // 4. Member Review Slider
  // ==========================================
  const slides = document.querySelectorAll(".review__slide");
  const reviewPrev = document.getElementById("review-prev");
  const reviewNext = document.getElementById("review-next");
  let currentSlide = 0;
  let reviewTimer = null;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active");
      if (i === index) slide.classList.add("active");
    });
  }

  function resetReviewTimer() {
    if (reviewTimer) clearInterval(reviewTimer);
    reviewTimer = setInterval(() => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }, 7000);
  }

  if (slides.length > 0) {
    if (reviewNext) {
      reviewNext.addEventListener("click", () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
        resetReviewTimer();
      });
    }

    if (reviewPrev) {
      reviewPrev.addEventListener("click", () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
        resetReviewTimer();
      });
    }

    resetReviewTimer();
  }

  // ==========================================
  // 5. BMI Calculator
  // ==========================================
  const bmiForm = document.getElementById("bmi-form");
  const bmiResult = document.getElementById("bmi-result");
  const bmiScore = document.getElementById("bmi-score");
  const bmiStatus = document.getElementById("bmi-status");
  const bmiMessage = document.getElementById("bmi-message");

  if (bmiForm) {
    bmiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const height = parseFloat(document.getElementById("bmi-height").value);
      const weight = parseFloat(document.getElementById("bmi-weight").value);

      if (!height || !weight || height <= 0 || weight <= 0) return;

      const heightInMeters = height / 100;
      const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

      bmiScore.textContent = bmi;
      bmiResult.style.display = "block";

      if (bmi < 18.5) {
        bmiStatus.textContent = "Underweight";
        bmiStatus.style.color = "#60a5fa";
        bmiMessage.textContent = "Recommended: Weight & Muscle Gain Program with high-protein nutrition guidance.";
      } else if (bmi >= 18.5 && bmi <= 24.9) {
        bmiStatus.textContent = "Normal / Healthy Weight";
        bmiStatus.style.color = "#34d399";
        bmiMessage.textContent = "Great job! Recommended: Strength Training or Athletic Conditioning to maintain peak form.";
      } else if (bmi >= 25 && bmi <= 29.9) {
        bmiStatus.textContent = "Overweight";
        bmiStatus.style.color = "#fbbf24";
        bmiMessage.textContent = "Recommended: Fat Loss Conditioning combined with Resistance Training.";
      } else {
        bmiStatus.textContent = "Obese";
        bmiStatus.style.color = "#f87171";
        bmiMessage.textContent = "Recommended: Personalized Fitness Program with 1-on-1 coach supervision.";
      }
    });
  }

  // ==========================================
  // 6. Modal Dialog & Toast Notifications
  // ==========================================
  function openModal(planName = "") {
    if (!modal) return;

    if (planName && planSelect) {
      for (let i = 0; i < planSelect.options.length; i++) {
        if (
          planSelect.options[i].value.toLowerCase().includes(planName.toLowerCase()) ||
          planName.toLowerCase().includes(planSelect.options[i].value.toLowerCase())
        ) {
          planSelect.selectedIndex = i;
          break;
        }
      }
    }

    // Close mobile menu if open
    if (navMenu && navMenu.classList.contains("open")) {
      navMenu.classList.remove("open");
      if (navToggle) {
        const icon = navToggle.querySelector("i");
        if (icon) icon.className = "ri-menu-4-line";
      }
    }

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  // Event Delegation for all modal open triggers
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest(".open-modal-btn, .price__btn");
    if (trigger) {
      e.preventDefault();
      const plan = trigger.getAttribute("data-plan") || "";
      openModal(plan);
    }
  });

  if (modalClose) {
    modalClose.addEventListener("click", (e) => {
      e.preventDefault();
      closeModal();
    });
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      e.preventDefault();
      closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" || e.keyCode === 27) {
      if (modal && modal.classList.contains("active")) {
        closeModal();
      }
    }
  });

  function showToast(message) {
    if (toast && toastMessage) {
      toastMessage.textContent = message;
      toast.classList.add("show");
      setTimeout(() => {
        toast.classList.remove("show");
      }, 4000);
    }
  }

  if (joinForm) {
    joinForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("member-name").value;
      const plan = planSelect ? planSelect.value : "Membership";

      closeModal();
      joinForm.reset();

      showToast(`Thank you, ${name}! Your request for ${plan} has been received. Our team will contact you shortly.`);
    });
  }
});
