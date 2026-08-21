/**
 * ZAZZLE SALON - APPOINTMENT BOOKING CONTROLLER
 * Dynamic Calendar & Booking Workflow (Years 2026 to 2030)
 */

(function () {
  const MONTH_NAMES_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const FULL_MONTHS_UPPER = [
    'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
    'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
  ];
  const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const DAY_SHORT = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const AVAILABLE_YEARS = [2026, 2027, 2028, 2029, 2030];
  const MIN_DATE = new Date(2026, 0, 1);
  const MAX_DATE = new Date(2030, 11, 31);

  function addDays(baseDate, days) {
    return new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + days);
  }

  function formatDateString(d) {
    return `${DAY_NAMES[d.getDay()]}, ${d.getDate()} ${MONTH_NAMES_SHORT[d.getMonth()]} ${d.getFullYear()}`;
  }

  function isSameDay(d1, d2) {
    if (!d1 || !d2) return false;
    return d1.getFullYear() === d2.getFullYear() &&
           d1.getMonth() === d2.getMonth() &&
           d1.getDate() === d2.getDate();
  }

  function initBookingApp() {
    // --- CALENDAR STATE (2026 to 2030) ---
    let currentStartDate = new Date(2026, 4, 18); // Monday, May 18, 2026
    let selectedDate = new Date(2026, 4, 19);     // Tuesday, May 19, 2026
    let activeYearView = 2026;

    // --- BOOKING STATE ---
    const bookingState = {
      location: 'Coimbatore — Race Course',
      experience: 'CUT',
      duration: '90 mins',
      stylist: 'Ananya',
      stylistRole: 'Creative Director',
      date: formatDateString(selectedDate),
      time: '11:30 AM',
      thumb: '../assets/booking/booking-summary-cut.png'
    };

    // --- DOM ELEMENTS ---
    const summaryThumb = document.getElementById('summary-thumb');
    const summaryExp = document.getElementById('summary-experience');
    const summaryStylist = document.getElementById('summary-stylist');
    const summaryDateTime = document.getElementById('summary-datetime');
    const summaryLocation = document.getElementById('summary-location');
    const summaryDuration = document.getElementById('summary-duration');

    const confirmBtn = document.getElementById('confirm-booking-btn');
    const modal = document.getElementById('confirmation-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    const modalService = document.getElementById('modal-service');
    const modalStylist = document.getElementById('modal-stylist');
    const modalDateTime = document.getElementById('modal-datetime');
    const modalLocation = document.getElementById('modal-location');

    // Calendar Elements
    const monthLabelText = document.getElementById('month-label-text');
    const monthSelectorBtn = document.getElementById('month-selector-btn');
    const monthDropdownMenu = document.getElementById('month-dropdown-menu');
    const datePrevBtn = document.getElementById('date-prev-btn');
    const dateNextBtn = document.getElementById('date-next-btn');
    const datePillsRow = document.getElementById('date-pills-row');

    // --- UPDATE SUMMARY BAR ---
    function updateSummary() {
      if (summaryThumb) summaryThumb.src = bookingState.thumb;
      if (summaryExp) summaryExp.textContent = bookingState.experience;
      if (summaryStylist) summaryStylist.textContent = `with ${bookingState.stylist}`;
      if (summaryDateTime) summaryDateTime.innerHTML = `${bookingState.date}<br>${bookingState.time}`;
      if (summaryLocation) summaryLocation.textContent = bookingState.location;
      if (summaryDuration) summaryDuration.textContent = bookingState.duration;
    }

    // --- RENDER DYNAMIC CALENDAR WEEK ---
    function renderCalendar() {
      if (!datePillsRow) return;

      const endDate = addDays(currentStartDate, 6);
      activeYearView = currentStartDate.getFullYear();

      // Update Header Month Label
      if (monthLabelText) {
        if (currentStartDate.getMonth() === endDate.getMonth()) {
          monthLabelText.textContent = `${FULL_MONTHS_UPPER[currentStartDate.getMonth()]} ${currentStartDate.getFullYear()}`;
        } else {
          const m1 = MONTH_NAMES_SHORT[currentStartDate.getMonth()].toUpperCase();
          const m2 = MONTH_NAMES_SHORT[endDate.getMonth()].toUpperCase();
          const y = endDate.getFullYear();
          monthLabelText.textContent = `${m1} – ${m2} ${y}`;
        }
      }

      // Build 7 Day Pills
      datePillsRow.innerHTML = '';
      for (let i = 0; i < 7; i++) {
        const dayDate = addDays(currentStartDate, i);
        const dayLabel = DAY_SHORT[dayDate.getDay()];
        const dayNum = dayDate.getDate();
        const fullDateStr = formatDateString(dayDate);
        const active = isSameDay(dayDate, selectedDate);

        const pill = document.createElement('div');
        pill.className = `date-pill-box${active ? ' active' : ''}`;
        pill.setAttribute('data-date', fullDateStr);
        pill.innerHTML = `
          <span class="date-day-label">${dayLabel}</span>
          <span class="date-num">${dayNum}</span>
        `;

        pill.addEventListener('click', () => {
          selectedDate = new Date(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate());
          bookingState.date = fullDateStr;
          renderCalendar();
          updateSummary();
        });

        datePillsRow.appendChild(pill);
      }

      renderMonthDropdown();
    }

    // --- RENDER MONTH & YEAR PICKER (2026 to 2030) ---
    function renderMonthDropdown() {
      if (!monthDropdownMenu) return;
      monthDropdownMenu.innerHTML = '';

      // 1. Year Tabs
      const yearTabsRow = document.createElement('div');
      yearTabsRow.className = 'year-tabs-row';

      AVAILABLE_YEARS.forEach(yr => {
        const yrBtn = document.createElement('button');
        yrBtn.type = 'button';
        yrBtn.className = `year-tab-btn${activeYearView === yr ? ' active' : ''}`;
        yrBtn.textContent = yr;

        yrBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          activeYearView = yr;
          renderMonthDropdown();
        });

        yearTabsRow.appendChild(yrBtn);
      });

      monthDropdownMenu.appendChild(yearTabsRow);

      // 2. 12 Month Grid for selected year
      const monthsGrid = document.createElement('div');
      monthsGrid.className = 'months-grid';

      for (let m = 0; m < 12; m++) {
        const mBtn = document.createElement('button');
        mBtn.type = 'button';
        const isCurrentActive = currentStartDate.getFullYear() === activeYearView &&
                               currentStartDate.getMonth() === m;
        mBtn.className = `month-option-btn${isCurrentActive ? ' active' : ''}`;
        mBtn.textContent = MONTH_NAMES_SHORT[m];

        mBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          // Find first Monday of target month or nearest prior Monday
          const firstOfMonth = new Date(activeYearView, m, 1);
          const dayOfWeek = firstOfMonth.getDay(); // 0 is Sun, 1 is Mon
          const diff = (dayOfWeek === 0 ? -6 : 1) - dayOfWeek;
          currentStartDate = addDays(firstOfMonth, diff);
          selectedDate = new Date(activeYearView, m, 1);
          bookingState.date = formatDateString(selectedDate);
          renderCalendar();
          updateSummary();
          closeMonthDropdown();
        });

        monthsGrid.appendChild(mBtn);
      }

      monthDropdownMenu.appendChild(monthsGrid);
    }

    function toggleMonthDropdown() {
      if (!monthDropdownMenu) return;
      const isShowing = monthDropdownMenu.classList.contains('show');
      if (isShowing) {
        closeMonthDropdown();
      } else {
        activeYearView = currentStartDate.getFullYear();
        renderMonthDropdown();
        monthDropdownMenu.classList.add('show');
        monthDropdownMenu.setAttribute('aria-hidden', 'false');
        if (monthSelectorBtn) {
          monthSelectorBtn.classList.add('open');
          monthSelectorBtn.setAttribute('aria-expanded', 'true');
        }
      }
    }

    function closeMonthDropdown() {
      if (!monthDropdownMenu) return;
      monthDropdownMenu.classList.remove('show');
      monthDropdownMenu.setAttribute('aria-hidden', 'true');
      if (monthSelectorBtn) {
        monthSelectorBtn.classList.remove('open');
        monthSelectorBtn.setAttribute('aria-expanded', 'false');
      }
    }

    if (monthSelectorBtn) {
      monthSelectorBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleMonthDropdown();
      });
    }

    document.addEventListener('click', (e) => {
      if (monthDropdownMenu && !monthDropdownMenu.contains(e.target) && e.target !== monthSelectorBtn) {
        closeMonthDropdown();
      }
    });

    // --- NEXT & PREV WEEK NAVIGATION (Bounded 2026 - 2030) ---
    if (dateNextBtn) {
      dateNextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const nextDate = addDays(currentStartDate, 7);
        if (nextDate <= MAX_DATE) {
          currentStartDate = nextDate;
          renderCalendar();
        }
      });
    }

    if (datePrevBtn) {
      datePrevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const prevDate = addDays(currentStartDate, -7);
        if (prevDate >= addDays(MIN_DATE, -7)) {
          currentStartDate = prevDate;
          renderCalendar();
        }
      });
    }

    // --- STEP 01: LOCATION SELECTION ---
    const locationCards = document.querySelectorAll('.location-card');
    locationCards.forEach(card => {
      card.addEventListener('click', () => {
        locationCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        bookingState.location = card.getAttribute('data-location') || 'Coimbatore — Race Course';
        updateSummary();
      });
    });

    // --- STEP 02: EXPERIENCE SELECTION ---
    const expCards = document.querySelectorAll('.experience-card');
    expCards.forEach(card => {
      card.addEventListener('click', () => {
        expCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        bookingState.experience = card.getAttribute('data-experience') || 'CUT';
        bookingState.duration = card.getAttribute('data-duration') || '90 mins';
        bookingState.thumb = card.getAttribute('data-thumb') || '../assets/booking/booking-summary-cut.png';
        updateSummary();
      });
    });

    // --- STEP 03: STYLIST SELECTION ---
    const stylistCards = document.querySelectorAll('.stylist-card');
    stylistCards.forEach(card => {
      card.addEventListener('click', () => {
        stylistCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        bookingState.stylist = card.getAttribute('data-stylist') || 'Ananya';
        bookingState.stylistRole = card.getAttribute('data-role') || '';
        updateSummary();
      });
    });

    // --- STEP 05: TIME SELECTION ---
    const timeBtns = document.querySelectorAll('.time-slot-btn');
    timeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        timeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        bookingState.time = btn.getAttribute('data-time') || '11:30 AM';
        updateSummary();
      });
    });

    // --- CONFIRMATION MODAL ---
    if (confirmBtn && modal) {
      confirmBtn.addEventListener('click', () => {
        if (modalService) modalService.textContent = bookingState.experience;
        if (modalStylist) modalStylist.textContent = `${bookingState.stylist} (${bookingState.stylistRole || 'Stylist'})`;
        if (modalDateTime) modalDateTime.textContent = `${bookingState.date} @ ${bookingState.time}`;
        if (modalLocation) modalLocation.textContent = bookingState.location;

        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
      });
    }

    if (modalCloseBtn && modal) {
      modalCloseBtn.addEventListener('click', () => {
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
      });
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.remove('show');
          modal.setAttribute('aria-hidden', 'true');
        }
      });
    }

    // --- INITIALIZE CALENDAR & SUMMARY ---
    renderCalendar();
    updateSummary();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBookingApp);
  } else {
    initBookingApp();
  }
})();
