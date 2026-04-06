/* DATA */
const concerts = [
    { city: 'Київ', venue: 'Docker-G Pub',    seats: 250, date: '25.10.2025', time: '19:00' },
    { city: 'Львів', venue: 'IFESTrepublic',  seats: 400, date: '01.11.2025', time: '20:00' },
    { city: 'Одеса', venue: 'Зелен театр',   seats: 700, date: '09.11.2025', time: '19:30' },
    { city: 'Харків', venue: 'ArtZavod',      seats: 500, date: '16.11.2025', time: '19:00' },
];

const members = [
    {
      name: 'Максим',
      role: 'Гітара',
      img: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      bio: 'Максим — засновник гурту та головний гітарист. Його рифи — фундамент, на якому тримається весь звук «Грим та Грім». Грає з 14 років, пройшов шлях від маленьких клубів до великих фестивальних сцен.'
    },
    {
      name: 'Олена',
      role: 'Вокал',
      img: 'https://images.unsplash.com/photo-1615748561835-cff146a0b3a2?q=80&w=986&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D7',
      bio: 'Олена зачаровує своїм голосом — від ніжного шепоту до потужного рок-крику. Її вокал додає гурту особливої душі та емоційної глибини. Закінчила консерваторію, але серце завжди належало рок-сцені.'
    },
    {
      name: 'Тарас',
      role: 'Барабани',
      img: 'https://images.unsplash.com/photo-1606695831875-6a4b34b8939c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      bio: 'Тарас — серце ритму гурту. Його барабани змушують публіку рухатись і відчувати музику фізично. Понад 10 років досвіду в різних жанрах — від джазу до металу.'
    }
];

  /* RENDER CONCERTS */
  const tbody = document.getElementById('concertsTbody');
  concerts.forEach((c, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${c.city}</strong> — ${c.venue}</td>
      <td>${c.seats}</td>
      <td>${c.date}, ${c.time}</td>
      <td class="td-action"><button class="btn-accent" onclick="openTicketPopup(${i})">Замовити квиток</button></td>
    `;
    tbody.appendChild(tr);
  });

  /* POPUP HELPERS */
  let currentConcertIdx = null;

  function openPopup(id) {
    document.getElementById(id).classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closePopup(id) {
    document.getElementById(id).classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.popup-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closePopup(overlay.id);
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') document.querySelectorAll('.popup-overlay.active').forEach(o => closePopup(o.id));
  });

  function openTicketPopup(idx) {
    currentConcertIdx = idx;
    const info = document.getElementById('ticketConcertInfo');
    if (idx !== null && concerts[idx]) {
      const c = concerts[idx];
      info.innerHTML = `<strong>${c.city} — ${c.venue}</strong><br>${c.date}, ${c.time} &nbsp;·&nbsp; Місць: ${c.seats}`;
      info.style.display = 'block';
    } else {
      info.innerHTML = 'Обери будь-який концерт зі списку нижче або на сторінці концертів.';
      info.style.display = 'block';
    }
    resetTicketForm();
    openPopup('ticketPopup');
  }

  function openMemberPopup(idx) {
    const m = members[idx];
    document.getElementById('memberPopupImg').src = m.img;
    document.getElementById('memberPopupImg').alt = m.name;
    document.getElementById('memberPopupName').textContent = m.name;
    document.getElementById('memberPopupRole').textContent = m.role;
    document.getElementById('memberPopupBio').textContent = m.bio;
    openPopup('memberPopup');
  }

  function openSocialPopup(platform) {
    document.getElementById('socialPopupTitle').textContent = platform;
    openPopup('socialPopup');
  }

  /* FORM VALIDATION HELPERS */
  function showErr(fieldId, errId, show) {
    const f = document.getElementById(fieldId);
    const e = document.getElementById(errId);
    if (show) { f.classList.add('error'); e.classList.add('show'); }
    else       { f.classList.remove('error'); e.classList.remove('show'); }
  }

  function validateEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }
  function validatePhone(v) { return /^[\d\s\+\-\(\)]{7,}$/.test(v.trim()); }

  /* CONTACT FORM */
  document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name  = document.getElementById('fname').value.trim();
    const email = document.getElementById('femail').value.trim();
    const msg   = document.getElementById('fmsg').value.trim();

    let ok = true;
    showErr('fname',  'err-name',  !name);   if (!name)  ok = false;
    showErr('femail', 'err-email', !validateEmail(email)); if (!validateEmail(email)) ok = false;
    showErr('fmsg',   'err-msg',   !msg);    if (!msg)   ok = false;

    if (!ok) return;

    const params = new URLSearchParams({ name, email, message: msg });
    const url = `/?${params.toString()}`;
    // GET request
    fetch(url, { method: 'GET' }).catch(() => {});

    document.getElementById('successMsg').textContent = `Дякуємо, ${name}! Ми отримали твоє повідомлення і зв'яжемось найближчим часом.`;
    openPopup('successPopup');
    this.reset();
  });

  /* TICKET FORM */
  function resetTicketForm() {
    document.getElementById('ticketForm').reset();
    ['tname','temail','tphone'].forEach(id => document.getElementById(id).classList.remove('error'));
    ['terr-name','terr-email','terr-phone'].forEach(id => document.getElementById(id).classList.remove('show'));
  }

  document.getElementById('ticketForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name  = document.getElementById('tname').value.trim();
    const email = document.getElementById('temail').value.trim();
    const phone = document.getElementById('tphone').value.trim();

    let ok = true;
    showErr('tname',  'terr-name',  !name);               if (!name)  ok = false;
    showErr('temail', 'terr-email', !validateEmail(email)); if (!validateEmail(email)) ok = false;
    showErr('tphone', 'terr-phone', !validatePhone(phone)); if (!validatePhone(phone)) ok = false;

    if (!ok) return;

    const c = currentConcertIdx !== null ? concerts[currentConcertIdx] : null;
    const params = new URLSearchParams({
      name, email, phone,
      concert: c ? `${c.city} — ${c.venue} ${c.date}` : 'загальний'
    });
    fetch(`/?${params.toString()}`, { method: 'GET' }).catch(() => {});

    closePopup('ticketPopup');
    const venue = c ? `${c.city} — ${c.venue} (${c.date}, ${c.time})` : 'обраний концерт';
    document.getElementById('successMsg').textContent = `Квиток на ${venue} заброньовано для ${name}. Деталі надішлемо на ${email}.`;
    openPopup('successPopup');
  });

  /* MOBILE MENU */
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  function closeMobile() {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
  }

  /* SMOOTH NAV */
  function smoothNav(e, selector) {
    e.preventDefault();
    closeMobile();
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  /* SCROLL ANIMATIONS */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  document.querySelectorAll('.member-card.fade-up').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.12}s`;
  });