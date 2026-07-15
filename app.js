// ABC Mobiles Dynamic Core Application Module
document.addEventListener('DOMContentLoaded', () => {
  // Ensure STORE_CONFIG is loaded
  if (typeof STORE_CONFIG === 'undefined') {
    console.error('STORE_CONFIG is not defined! Make sure config.js is loaded first.');
    return;
  }

  // DOM Elements
  const header = document.getElementById('header');
  const burgerBtn = document.getElementById('burger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const drawerClose = document.getElementById('drawer-close');
  const drawerLinks = document.querySelectorAll('.drawer-link-item');
  const serviceSearch = document.getElementById('service-search');
  const repairGrid = document.getElementById('repair-grid');
  const accGrid = document.getElementById('acc-grid');
  const filterTabs = document.getElementById('filter-tabs');
  const enquiryModal = document.getElementById('enquiry-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const enquiryForm = document.getElementById('enquiry-form');
  const modalServiceTitle = document.getElementById('modal-service-title');
  const formServiceName = document.getElementById('form-service-name');
  const groupDevice = document.getElementById('group-device');
  const formDeviceModel = document.getElementById('form-device-model');
  const labelDetails = document.getElementById('label-details');
  const formDetails = document.getElementById('form-details');
  const groupDatetime = document.getElementById('group-datetime');
  const formAppointmentTime = document.getElementById('form-appointment-time');
  const formUserName = document.getElementById('form-user-name');

  // --- Dynamic Configuration Hydration ---
  function hydrateTemplate() {
    // Brand Names
    document.querySelectorAll('.config-brand-abc').forEach(el => {
      el.textContent = STORE_CONFIG.brandName.firstWord;
    });
    document.querySelectorAll('.config-brand-mob').forEach(el => {
      el.textContent = STORE_CONFIG.brandName.secondWord;
    });

    // Hero Text
    const heroEyebrow = document.getElementById('config-hero-eyebrow');
    if (heroEyebrow) heroEyebrow.textContent = STORE_CONFIG.eyebrowText;

    const heroL1 = document.getElementById('config-hero-l1');
    if (heroL1) heroL1.textContent = STORE_CONFIG.brandName.firstWord;

    const heroL2 = document.getElementById('config-hero-l2');
    if (heroL2) heroL2.textContent = STORE_CONFIG.brandName.secondWord;

    const taglineStrip = document.getElementById('config-tagline-strip');
    if (taglineStrip) taglineStrip.innerHTML = STORE_CONFIG.taglineHtml;

    const heroSub = document.getElementById('config-hero-sub');
    if (heroSub) heroSub.textContent = STORE_CONFIG.descriptionText;

    // Contact Information
    const contactLocation = document.getElementById('config-contact-location');
    if (contactLocation) contactLocation.textContent = STORE_CONFIG.locationAddress;

    const contactHours = document.getElementById('config-contact-hours');
    if (contactHours) contactHours.textContent = STORE_CONFIG.workingHours;

    const footerAddressHours = document.getElementById('config-footer-address-hours');
    if (footerAddressHours) {
      footerAddressHours.innerHTML = `${STORE_CONFIG.brandName.firstWord} ${STORE_CONFIG.brandName.secondWord} &middot; ${STORE_CONFIG.locationAddress.split(',')[0]} &middot; Mon–Sat 9AM–9PM`;
    }

    // Call Links
    document.querySelectorAll('.config-phone-href').forEach(el => {
      el.href = STORE_CONFIG.phoneNumberLink;
    });
    document.querySelectorAll('.config-phone-text').forEach(el => {
      el.textContent = STORE_CONFIG.phoneNumber;
    });

    // WhatsApp Display Label
    document.querySelectorAll('.config-wa-label').forEach(el => {
      el.textContent = STORE_CONFIG.whatsAppLabel;
    });

    // Instagram Links
    document.querySelectorAll('.config-ig-link').forEach(el => {
      el.href = STORE_CONFIG.instagramUrl;
      el.textContent = STORE_CONFIG.instagramLabel;
    });

    // Map Embed URL
    const mapIframe = document.getElementById('config-map-iframe');
    if (mapIframe) mapIframe.src = STORE_CONFIG.mapIframeUrl;
  }

  // --- Header Scroll Animation ---
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Mobile Navigation Menu Drawer ---
  function toggleDrawer() {
    mobileDrawer.classList.toggle('active');
    drawerOverlay.classList.toggle('active');
    document.body.style.overflow = mobileDrawer.classList.contains('active') ? 'hidden' : '';
  }

  if (burgerBtn) burgerBtn.addEventListener('click', toggleDrawer);
  if (drawerClose) drawerClose.addEventListener('click', toggleDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', toggleDrawer);
  drawerLinks.forEach(link => {
    link.addEventListener('click', toggleDrawer);
  });

  // --- Render Repair Services Catalog ---
  function renderRepairs(filterText = "") {
    if (!repairGrid) return;
    repairGrid.innerHTML = "";
    const cleanFilter = filterText.toLowerCase().trim();
    
    const filtered = STORE_CONFIG.repairServices.filter(s => 
      s.name.toLowerCase().includes(cleanFilter) || 
      (s.searchTerms && s.searchTerms.toLowerCase().includes(cleanFilter))
    );

    if (filtered.length === 0) {
      repairGrid.innerHTML = `
        <div class="grid-empty">
          <p>We couldn't find a standard service matching "${filterText}".</p>
          <button class="btn btn-outline whatsapp-trigger" data-service="Custom Technical Enquiry">Message Support on WhatsApp</button>
        </div>
      `;
      // Bind event on dynamically generated empty-state button
      repairGrid.querySelector('.whatsapp-trigger').addEventListener('click', (e) => {
        openEnquiryModal(e.target.dataset.service);
      });
      return;
    }

    filtered.forEach(s => {
      const card = document.createElement('div');
      card.className = 'svc-card';
      card.innerHTML = `
        <div class="svc-icon">${s.icon}</div>
        <h3>${s.name}</h3>
        <button class="svc-link" data-service="${s.name}">Enquire →</button>
      `;
      card.querySelector('.svc-link').addEventListener('click', (e) => {
        openEnquiryModal(e.target.dataset.service);
      });
      repairGrid.appendChild(card);
    });
  }

  // --- Render Accessories Catalog ---
  function renderAccessories(category = "all") {
    if (!accGrid) return;
    accGrid.innerHTML = "";
    
    const filtered = category === "all" 
      ? STORE_CONFIG.accessories 
      : STORE_CONFIG.accessories.filter(a => a.category === category);

    filtered.forEach((a) => {
      // Find the absolute 1-indexed number from global catalog
      const indexNum = String(STORE_CONFIG.accessories.indexOf(a) + 1).padStart(2, '0');
      const card = document.createElement('div');
      card.className = 'acc-card';
      card.innerHTML = `
        <div class="num">${indexNum}</div>
        <div class="icon">${a.icon}</div>
        <h3>${a.name}</h3>
        <p>${a.desc}</p>
        <button class="btn-acc-enquire" data-service="${a.name}">Enquire Stock →</button>
      `;
      card.querySelector('.btn-acc-enquire').addEventListener('click', (e) => {
        openEnquiryModal(e.target.dataset.service);
      });
      accGrid.appendChild(card);
    });
  }

  // Bind live search filter keys
  if (serviceSearch) {
    serviceSearch.addEventListener('input', (e) => {
      renderRepairs(e.target.value);
    });
  }

  // Bind accessories filter category actions
  if (filterTabs) {
    filterTabs.addEventListener('click', (e) => {
      if (!e.target.classList.contains('tab-btn')) return;
      
      // Toggle active states
      filterTabs.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');
      
      // Update catalog render
      renderAccessories(e.target.dataset.category);
    });
  }

  // --- Dynamic Enquiry Popup Modal ---
  function openEnquiryModal(serviceName) {
    if (!enquiryModal) return;
    modalServiceTitle.textContent = serviceName;
    formServiceName.value = serviceName;
    
    enquiryForm.reset();
    
    // Dynamic form customization depending on the service category clicked
    if (serviceName === "Appointment Booking") {
      groupDevice.style.display = "block";
      formDeviceModel.required = true;
      labelDetails.textContent = "Tell us about the issue *";
      formDetails.placeholder = "Explain what repairs you need scheduled...";
      
      groupDatetime.style.display = "block";
      formAppointmentTime.required = true;
    } else if (serviceName === "General Enquiry" || serviceName === "Custom Technical Enquiry") {
      groupDevice.style.display = "block";
      formDeviceModel.required = false; 
      formDeviceModel.placeholder = "e.g., iPhone, OnePlus (Optional)";
      labelDetails.textContent = "What is your message? *";
      formDetails.placeholder = "Enter your questions or support enquiries here...";
      
      groupDatetime.style.display = "none";
      formAppointmentTime.required = false;
    } else if (["Mobile Recharge Services", "Quick Money Transfer", "Instant Recharge Services", "Quick Money Transfer", "Recharge", "Money Transfer"].some(el => serviceName.includes(el) || el.includes(serviceName))) {
      groupDevice.style.display = "none";
      formDeviceModel.required = false;
      labelDetails.textContent = "Service request details *";
      formDetails.placeholder = "Enter operator/circle or transaction details you're checking on...";
      
      groupDatetime.style.display = "none";
      formAppointmentTime.required = false;
    } else {
      // General Repair or Accessory Item
      groupDevice.style.display = "block";
      formDeviceModel.required = true;
      formDeviceModel.placeholder = "e.g., iPhone 13, OnePlus Nord 2";
      labelDetails.textContent = "Details / Specific Requests *";
      formDetails.placeholder = `Describe your display, battery status, covers needed, or questions regarding ${serviceName}...`;
      
      groupDatetime.style.display = "none";
      formAppointmentTime.required = false;
    }
    
    enquiryModal.classList.add('active');
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!enquiryModal) return;
    enquiryModal.classList.remove('active');
    if (!mobileDrawer.classList.contains('active')) {
      document.body.style.overflow = "";
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (enquiryModal) {
    enquiryModal.addEventListener('click', (e) => {
      if (e.target === enquiryModal) closeModal();
    });
  }

  // Submit and route URL text construction
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const serviceName = formServiceName.value;
      const deviceModel = formDeviceModel.value.trim();
      const details = formDetails.value.trim();
      const appointmentTime = formAppointmentTime.value;
      const userName = formUserName.value.trim();

      // Format Text Template
      let message = `*${STORE_CONFIG.brandName.firstWord} ${STORE_CONFIG.brandName.secondWord} ENQUIRY*\n`;
      message += `---------------------------------\n`;
      message += `*Service:* ${serviceName}\n`;
      
      if (deviceModel && groupDevice.style.display !== "none") {
        message += `*Device:* ${deviceModel}\n`;
      }
      
      if (appointmentTime && groupDatetime.style.display !== "none") {
        const formattedDate = new Date(appointmentTime).toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short'
        });
        message += `*Preferred Time:* ${formattedDate}\n`;
      }
      
      message += `*Details:* ${details}\n`;
      
      if (userName) {
        message += `*Customer Name:* ${userName}\n`;
      }
      
      message += `---------------------------------\n`;
      message += `_Sent via ${STORE_CONFIG.brandName.firstWord.toLowerCase()}${STORE_CONFIG.brandName.secondWord.toLowerCase()}.com website_`;

      // Redirect link
      const waUrl = `https://wa.me/${STORE_CONFIG.whatsAppNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener');
      
      closeModal();
    });
  }

  // Bind static page buttons (hero CTAs, FAB, contact buttons, drawer triggers)
  document.body.addEventListener('click', (e) => {
    const trigger = e.target.closest('.whatsapp-trigger');
    if (trigger) {
      e.preventDefault();
      const service = trigger.dataset.service || "General Enquiry";
      openEnquiryModal(service);
    }
  });

  // Handle escape keys
  document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") {
      closeModal();
      if (mobileDrawer && mobileDrawer.classList.contains('active')) toggleDrawer();
    }
  });

  // Initialize Hydration and render catalogs
  hydrateTemplate();
  renderRepairs();
  renderAccessories();
});
