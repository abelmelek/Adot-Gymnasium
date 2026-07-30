/* 
  Adot Gymnasium - Interactive Application Engine
*/

document.addEventListener('DOMContentLoaded', () => {
  // Preloader Intro Animation
  const preloader = document.getElementById('introPreloader');
  const bar = document.getElementById('preloaderBar');
  
  if (bar) {
    setTimeout(() => {
      bar.style.width = '100%';
    }, 100);
  }
  
  setTimeout(() => {
    if (preloader) {
      preloader.classList.add('fade-out');
    }
  }, 2200);

  initNavigation();
  initThemeToggle();
  initBmiCalculator();
  initPricingToggle();
  initScheduleTabs();
  initRegistrationModal();
});

// Mobile Navigation Toggle
function initNavigation() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }
}

// BMI Calculator Logic
function initBmiCalculator() {
  const form = document.getElementById('bmiCalcForm');
  const valText = document.getElementById('bmiValueText');
  const statusBadge = document.getElementById('bmiStatusBadge');
  const adviceText = document.getElementById('bmiAdviceText');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const weight = parseFloat(document.getElementById('bmiWeight').value);
      const height = parseFloat(document.getElementById('bmiHeight').value) / 100;

      if (weight && height) {
        const bmi = (weight / (height * height)).toFixed(1);
        valText.textContent = bmi;

        if (bmi < 18.5) {
          statusBadge.textContent = 'Underweight';
          statusBadge.style.background = 'rgba(245, 158, 11, 0.2)';
          statusBadge.style.color = '#F59E0B';
          adviceText.textContent = 'We recommend muscle building strength sessions and calorie surplus guidance.';
        } else if (bmi >= 18.5 && bmi <= 24.9) {
          statusBadge.textContent = 'Healthy Weight';
          statusBadge.style.background = 'rgba(16, 185, 129, 0.2)';
          statusBadge.style.color = '#10B981';
          adviceText.textContent = 'Excellent body composition! Maintain your fitness with our daily strength & cardio sessions.';
        } else if (bmi >= 25 && bmi <= 29.9) {
          statusBadge.textContent = 'Overweight';
          statusBadge.style.background = 'rgba(232, 122, 30, 0.2)';
          statusBadge.style.color = 'var(--primary-orange)';
          adviceText.textContent = 'Great time to join our HIIT fat loss and endurance workouts to tone your body.';
        } else {
          statusBadge.textContent = 'Obese Range';
          statusBadge.style.background = 'rgba(239, 68, 68, 0.2)';
          statusBadge.style.color = '#EF4444';
          adviceText.textContent = 'Dedicated personal coaching recommended to create custom meal plans and cardio splits.';
        }
      }
    });
  }
}

// Monthly / Annual Pricing Toggle
function initPricingToggle() {
  const toggle = document.getElementById('billingToggle');
  const basicVal = document.getElementById('basicPriceVal');
  const premiumVal = document.getElementById('premiumPriceVal');
  const vipVal = document.getElementById('vipPriceVal');

  if (toggle) {
    toggle.addEventListener('change', () => {
      if (toggle.checked) {
        // Annual 20% discount
        if (basicVal) basicVal.textContent = '2,000';
        if (premiumVal) premiumVal.textContent = '3,040';
        if (vipVal) vipVal.textContent = '5,200';
      } else {
        // Standard Monthly
        if (basicVal) basicVal.textContent = '2,500';
        if (premiumVal) premiumVal.textContent = '3,800';
        if (vipVal) vipVal.textContent = '6,500';
      }
    });
  }
}

// Schedule Day Filtering
function initScheduleTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const rows = document.querySelectorAll('.schedule-row');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const day = btn.getAttribute('data-day');

      rows.forEach(row => {
        if (day === 'all' || row.getAttribute('data-day') === day) {
          row.style.display = 'table-row';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });
}

// Registration Modal Popup Handlers
function initRegistrationModal() {
  const modal = document.getElementById('registrationModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const triggerBtns = document.querySelectorAll('.trigger-modal');
  const planSelect = document.getElementById('modalPlanSelect');
  const regForm = document.getElementById('registrationForm');

  function openModal(planName) {
    if (modal) {
      if (planSelect && planName) {
        planSelect.value = planName;
      }
      modal.style.setProperty('display', 'flex', 'important');
      modal.style.opacity = '1';
      modal.style.pointerEvents = 'auto';
      modal.classList.add('active');
    }
  }

  function closeModal() {
    if (modal) {
      modal.style.opacity = '0';
      modal.style.pointerEvents = 'none';
      modal.classList.remove('active');
      setTimeout(() => {
        modal.style.setProperty('display', 'none', 'important');
      }, 300);
    }
  }

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const plan = btn.getAttribute('data-plan') || 'Premium';
      openModal(plan);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  if (regForm) {
    regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal();
      showToast('Registration submitted! We will contact you shortly.');
    });
  }
}

// Toast Popup Notification
function showToast(msg) {
  let toast = document.querySelector('.toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

// Light / Dark Theme Mode Switcher
function initThemeToggle() {
  const themeBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');
  const savedTheme = localStorage.getItem('adot_theme') || 'dark';

  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    if (themeIcon) themeIcon.className = 'fas fa-sun';
  } else {
    document.body.classList.remove('light-mode');
    if (themeIcon) themeIcon.className = 'fas fa-moon';
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      const isLight = document.body.classList.contains('light-mode');
      
      if (themeIcon) {
        themeIcon.className = isLight ? 'fas fa-sun' : 'fas fa-moon';
      }
      
      localStorage.setItem('adot_theme', isLight ? 'light' : 'dark');
      showToast(isLight ? 'Light Mode Activated ☀️' : 'Dark Mode Activated 🌙');
    });
  }
}
