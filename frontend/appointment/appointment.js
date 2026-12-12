/**
 * ZAZZLE SALON - APPOINTMENT BOOKING CONTROLLER
 * Dynamic Calendar & Booking Workflow (Years 2026 to 2030) + Spring Boot API Integration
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

  function formatIsoDate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function isSameDay(d1, d2) {
    if (!d1 || !d2) return false;
    return d1.getFullYear() === d2.getFullYear() &&
           d1.getMonth() === d2.getMonth() &&
           d1.getDate() === d2.getDate();
  }

  function makeKeyboardAccessible(el, onActivate) {
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onActivate();
      }
    });
  }

  function initBookingApp() {
    const today = new Date();
    const defaultStart = today >= MIN_DATE && today <= MAX_DATE
      ? new Date(today.getFullYear(), today.getMonth(), today.getDate())
      : new Date(2026, 4, 18);
    let currentStartDate = defaultStart;
    let selectedDate = new Date(defaultStart.getFullYear(), defaultStart.getMonth(), defaultStart.getDate());
    let activeYearView = selectedDate.getFullYear();

    const bookingState = {
      location: 'Coimbatore — Race Course',
      experience: 'CUT',
      duration: '90 mins',
      stylist: 'Ananya',
      stylistRole: 'Creative Director',
      date: formatDateString(selectedDate),
      isoDate: formatIsoDate(selectedDate),
      time: '11:30 AM',
      thumb: '../assets/booking/booking-summary-cut.png'
    };

    const summaryThumb = document.getElementById('summary-thumb');
    const summaryExp = document.getElementById('summary-experience');
    const summaryStylist = document.getElementById('summary-stylist');
    const summaryDateTime = document.getElementById('summary-datetime');
    const summaryLocation = document.getElementById('summary-location');
    const summaryDuration = document.getElementById('summary-duration');

    const confirmBtn = document.getElementById('confirm-booking-btn');
    const modal = document.getElementById('confirmation-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    const modalReference = document.getElementById('modal-reference');
    const modalService = document.getElementById('modal-service');
    const modalStylist = document.getElementById('modal-stylist');
    const modalDateTime = document.getElementById('modal-datetime');
    const modalLocation = document.getElementById('modal-location');

    const customerNameInput = document.getElementById('customer-name');
    const customerPhoneInput = document.getElementById('customer-phone');
    const customerEmailInput = document.getElementById('customer-email');
    const customerNotesInput = document.getElementById('customer-notes');
    const bookingErrorMsg = document.getElementById('booking-error-msg');

    const monthLabelText = document.getElementById('month-label-text');
    const monthSelectorBtn = document.getElementById('month-selector-btn');
    const monthDropdownMenu = document.getElementById('month-dropdown-menu');
    const datePrevBtn = document.getElementById('date-prev-btn');
    const dateNextBtn = document.getElementById('date-next-btn');
    const datePillsRow = document.getElementById('date-pills-row');
    const timeBtns = document.querySelectorAll('.time-slot-btn');

    function showError(msg) {
      if (!bookingErrorMsg) return;
      bookingErrorMsg.textContent = msg;
      bookingErrorMsg.hidden = false;
      bookingErrorMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function clearError() {
      if (!bookingErrorMsg) return;
      bookingErrorMsg.textContent = '';
      bookingErrorMsg.hidden = true;
    }

    function updateSummary() {
      if (summaryThumb) summaryThumb.src = bookingState.thumb;
      if (summaryExp) summaryExp.textContent = bookingState.experience;
      if (summaryStylist) summaryStylist.textContent = `with ${bookingState.stylist}`;
      if (summaryDateTime) {
        summaryDateTime.textContent = '';
        summaryDateTime.appendChild(document.createTextNode(bookingState.date));
        summaryDateTime.appendChild(document.createElement('br'));
        summaryDateTime.appendChild(document.createTextNode(bookingState.time));
      }
      if (summaryLocation) summaryLocation.textContent = bookingState.location;
      if (summaryDuration) summaryDuration.textContent = bookingState.duration;
    }

    async function refreshAvailability() {
      if (!timeBtns.length) return;
      const cfg = window.ZAZZLE_CONFIG;
      if (!cfg || !cfg.isConfigured()) {
        return;
      }
      const params = new URLSearchParams({
        location: bookingState.location,
        stylist: bookingState.stylist,
        date: bookingState.isoDate
      });
      try {
        const res = await fetch(cfg.apiUrl(`/api/appointments/availability?${params.toString()}`));
        if (!res.ok) return;
        const data = await res.json();
        const booked = new Set(Array.isArray(data.bookedTimes) ? data.bookedTimes : []);

        let activeWasBooked = false;
        timeBtns.forEach(btn => {
          const slot = btn.getAttribute('data-time');
          const isBooked = booked.has(slot);
          btn.disabled = isBooked;
          btn.classList.toggle('is-booked', isBooked);
          if (isBooked && btn.classList.contains('active')) {
            btn.classList.remove('active');
            activeWasBooked = true;
          }
        });

        if (activeWasBooked) {
          const firstAvailable = Array.from(timeBtns).find(b => !b.disabled);
          if (firstAvailable) {
            firstAvailable.classList.add('active');
            bookingState.time = firstAvailable.getAttribute('data-time') || '';
          } else {
            bookingState.time = 'No slots available';
          }
          updateSummary();
        }
      } catch (_) {
        // Keep UI usable if offline or server unreachable
      }
    }

    function renderCalendar() {
      if (!datePillsRow) return;

      const endDate = addDays(currentStartDate, 6);
      activeYearView = currentStartDate.getFullYear();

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

        const daySpan = document.createElement('span');
        daySpan.className = 'date-day-label';
        daySpan.textContent = dayLabel;

        const numSpan = document.createElement('span');
        numSpan.className = 'date-num';
        numSpan.textContent = String(dayNum);

        pill.appendChild(daySpan);
        pill.appendChild(numSpan);

        const selectDay = () => {
          selectedDate = new Date(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate());
          bookingState.date = fullDateStr;
          bookingState.isoDate = formatIsoDate(selectedDate);
          clearError();
          renderCalendar();
          updateSummary();
          refreshAvailability();
        };

        pill.addEventListener('click', selectDay);
        makeKeyboardAccessible(pill, selectDay);
        datePillsRow.appendChild(pill);
      }

      renderMonthDropdown();
    }

    function renderMonthDropdown() {
      if (!monthDropdownMenu) return;
      monthDropdownMenu.innerHTML = '';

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
          const firstOfMonth = new Date(activeYearView, m, 1);
          const dayOfWeek = firstOfMonth.getDay();
          const diff = (dayOfWeek === 0 ? -6 : 1) - dayOfWeek;
          currentStartDate = addDays(firstOfMonth, diff);
          selectedDate = new Date(activeYearView, m, 1);
          bookingState.date = formatDateString(selectedDate);
          bookingState.isoDate = formatIsoDate(selectedDate);
          clearError();
          renderCalendar();
          updateSummary();
          refreshAvailability();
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

    // STEP 01: LOCATION
    const locationCards = document.querySelectorAll('.location-card');
    locationCards.forEach(card => {
      const selectLocation = () => {
        locationCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        bookingState.location = card.getAttribute('data-location') || 'Coimbatore — Race Course';
        clearError();
        updateSummary();
        refreshAvailability();
      };
      card.addEventListener('click', selectLocation);
      makeKeyboardAccessible(card, selectLocation);
    });

    // STEP 02: EXPERIENCE
    const expCards = document.querySelectorAll('.experience-card');
    expCards.forEach(card => {
      const selectExperience = () => {
        expCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        bookingState.experience = card.getAttribute('data-experience') || 'CUT';
        bookingState.duration = card.getAttribute('data-duration') || '90 mins';
        bookingState.thumb = card.getAttribute('data-thumb') || '../assets/booking/booking-summary-cut.png';
        clearError();
        updateSummary();
      };
      card.addEventListener('click', selectExperience);
      makeKeyboardAccessible(card, selectExperience);
    });

    // STEP 03: STYLIST
    const stylistCards = document.querySelectorAll('.stylist-card');
    stylistCards.forEach(card => {
      const selectStylist = () => {
        stylistCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        bookingState.stylist = card.getAttribute('data-stylist') || 'Ananya';
        bookingState.stylistRole = card.getAttribute('data-role') || '';
        clearError();
        updateSummary();
        refreshAvailability();
      };
      card.addEventListener('click', selectStylist);
      makeKeyboardAccessible(card, selectStylist);
    });

    // STEP 05: TIME
    timeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        timeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        bookingState.time = btn.getAttribute('data-time') || '11:30 AM';
        clearError();
        updateSummary();
      });
    });

    // SUBMIT BOOKING TO SPRING BOOT API
    if (confirmBtn && modal) {
      confirmBtn.addEventListener('click', async () => {
        clearError();

        const customerName = customerNameInput ? customerNameInput.value.trim() : '';
        const customerPhone = customerPhoneInput ? customerPhoneInput.value.trim() : '';
        const customerEmail = customerEmailInput ? customerEmailInput.value.trim() : '';
        const notes = customerNotesInput ? customerNotesInput.value.trim() : '';

        if (!customerName) {
          showError('Please enter your full name in Step 06.');
          if (customerNameInput) customerNameInput.focus();
          return;
        }
        if (!customerPhone) {
          showError('Please enter your phone number in Step 06.');
          if (customerPhoneInput) customerPhoneInput.focus();
          return;
        }
        if (!customerEmail || !customerEmail.includes('@')) {
          showError('Please enter a valid email address in Step 06.');
          if (customerEmailInput) customerEmailInput.focus();
          return;
        }
        if (!bookingState.time || bookingState.time === 'No slots available') {
          showError('Please select an available time slot.');
          return;
        }

        const cfg = window.ZAZZLE_CONFIG;
        if (!cfg || !cfg.isConfigured()) {
          showError('Online booking is currently unavailable. Please call +91 88706 66677 to reserve your session.');
          return;
        }

        confirmBtn.disabled = true;

        try {
          const response = await fetch(cfg.apiUrl('/api/appointments'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              location: bookingState.location,
              experience: bookingState.experience,
              stylist: bookingState.stylist,
              appointmentDate: bookingState.isoDate,
              appointmentTime: bookingState.time,
              customerName,
              customerPhone,
              customerEmail,
              notes
            })
          });

          const data = await response.json().catch(() => ({}));

          if (!response.ok) {
            const firstFieldErr = data.errors ? Object.values(data.errors)[0] : null;
            showError(firstFieldErr || data.message || 'Unable to complete booking. Please try again.');
            if (response.status === 409) {
              refreshAvailability();
            }
            return;
          }

          if (modalReference) modalReference.textContent = data.bookingReference || 'CONFIRMED';
          if (modalService) modalService.textContent = data.experience || bookingState.experience;
          if (modalStylist) modalStylist.textContent = `${data.stylist || bookingState.stylist} (${bookingState.stylistRole || 'Stylist'})`;
          if (modalDateTime) modalDateTime.textContent = `${bookingState.date} @ ${data.appointmentTime || bookingState.time}`;
          if (modalLocation) modalLocation.textContent = data.location || bookingState.location;

          modal.classList.add('show');
          modal.setAttribute('aria-hidden', 'false');
          refreshAvailability();
        } catch (_) {
          showError('Online booking service is currently unreachable. Please call +91 88706 66677 to reserve your session.');
        } finally {
          confirmBtn.disabled = false;
        }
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

    renderCalendar();
    updateSummary();
    refreshAvailability();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBookingApp);
  } else {
    initBookingApp();
  }
})();
