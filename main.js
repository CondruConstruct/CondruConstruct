// Condru Construct Premium – script principal

(function () {
  const body = document.body;
  const isMobileViewport = () => window.matchMedia('(max-width: 768px)').matches;

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      body.classList.toggle('nav-open');
    });
  }

  // Mega-dropdown Servicii
  const servicesItem = document.querySelector('.nav-item-services');
  if (servicesItem) {
    const servicesToggle = servicesItem.querySelector('.nav-dropdown-toggle');
    const categoryButtons = Array.from(servicesItem.querySelectorAll('.mega-category'));
    const panels = Array.from(servicesItem.querySelectorAll('.mega-panel'));

    const setActiveCategory = (category) => {
      categoryButtons.forEach((button) => {
        button.classList.toggle('is-active', button.dataset.category === category);
      });
      panels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.dataset.panel === category);
      });
    };

    const openServices = () => {
      servicesItem.classList.add('open');
      if (servicesToggle) servicesToggle.setAttribute('aria-expanded', 'true');
    };

    const closeServices = () => {
      servicesItem.classList.remove('open');
      if (servicesToggle) servicesToggle.setAttribute('aria-expanded', 'false');
      if (isMobileViewport()) {
        categoryButtons.forEach((button) => button.classList.remove('is-active'));
        panels.forEach((panel) => panel.classList.remove('is-active'));
      }
    };

    // categorie activă implicit
    if (categoryButtons.length) {
      setActiveCategory(categoryButtons[0].dataset.category);
    }

    // Desktop: hover/click pe Servicii deschide dropdown
    servicesItem.addEventListener('mouseenter', () => {
      if (!isMobileViewport()) openServices();
    });

    servicesItem.addEventListener('mouseleave', () => {
      if (!isMobileViewport()) closeServices();
    });

    if (servicesToggle) {
      servicesToggle.addEventListener('click', (event) => {
        event.stopPropagation();

        if (isMobileViewport()) {
          servicesItem.classList.toggle('open');
          const opened = servicesItem.classList.contains('open');
          servicesToggle.setAttribute('aria-expanded', opened ? 'true' : 'false');

          if (opened && categoryButtons.length) {
            setActiveCategory(categoryButtons[0].dataset.category);
          } else if (!opened) {
            closeServices();
          }
          return;
        }

        // desktop click = toggle explicit
        servicesItem.classList.toggle('open');
        const opened = servicesItem.classList.contains('open');
        servicesToggle.setAttribute('aria-expanded', opened ? 'true' : 'false');
      });
    }

    // Categorii: desktop hover / mobile click
    categoryButtons.forEach((button) => {
      button.addEventListener('mouseenter', () => {
        if (!isMobileViewport()) {
          setActiveCategory(button.dataset.category);
        }
      });

      button.addEventListener('focus', () => {
        setActiveCategory(button.dataset.category);
      });

      button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (!isMobileViewport()) {
          setActiveCategory(button.dataset.category);
          return;
        }

        const isAlreadyActive = button.classList.contains('is-active');
        if (isAlreadyActive) {
          button.classList.remove('is-active');
          const panel = servicesItem.querySelector(`.mega-panel[data-panel="${button.dataset.category}"]`);
          if (panel) panel.classList.remove('is-active');
        } else {
          setActiveCategory(button.dataset.category);
        }
      });
    });

    // Închidere la click în afară
    document.addEventListener('click', (event) => {
      if (!servicesItem.contains(event.target)) {
        closeServices();
      }
    });

    // Reset când se schimbă viewport-ul
    window.addEventListener('resize', () => {
      if (!isMobileViewport() && categoryButtons.length) {
        setActiveCategory(categoryButtons[0].dataset.category);
      }
      if (!servicesItem.matches(':hover') && !isMobileViewport()) {
        closeServices();
      }
    });
  }

  // Quick contact – panel stânga
  const quickContact = document.getElementById('quick-contact-toggle');
  const quickPanel = document.getElementById('quick-contact-panel');
  if (quickContact && quickPanel) {
    quickContact.addEventListener('click', () => {
      const visible = quickPanel.style.display === 'block';
      quickPanel.style.display = visible ? 'none' : 'block';
    });
    document.addEventListener('click', (event) => {
      if (!quickPanel.contains(event.target) && event.target !== quickContact) {
        quickPanel.style.display = 'none';
      }
    });
  }

  // Chat online – demo
  const chatToggle = document.getElementById('chat-widget-toggle');
  const chatPanel = document.getElementById('chat-widget-panel');
  const chatForm = document.getElementById('chat-widget-form');
  if (chatToggle && chatPanel) {
    chatToggle.addEventListener('click', () => {
      const visible = chatPanel.style.display === 'block';
      chatPanel.style.display = visible ? 'none' : 'block';
    });
  }
  if (chatForm) {
    chatForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const textarea = chatForm.querySelector('textarea');
      if (textarea && textarea.value.trim()) {
        alert('Mesajul a fost trimis (demo). Pentru chat real va trebui conectat un serviciu extern.');
        textarea.value = '';
      }
    });
  }

  // Formular contact principal – salvează în tabel (demo local)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const successEl = document.getElementById('contact-success');
    const tableBody = document.getElementById('lead-table-body');
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(contactForm));
      if (tableBody) {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${data.nume || ''}</td><td>${data.telefon || ''}</td><td>${data.email || ''}</td><td>${data.serviciu || ''}</td>`;
        tableBody.prepend(tr);
      }
      if (successEl) {
        successEl.textContent = 'Cererea a fost înregistrată. În varianta finală, compania va primi datele pe email, iar tu un mesaj de confirmare.';
      }
      contactForm.reset();
    });
  }

  // Formular newsletter – demo
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    const msg = document.getElementById('newsletter-msg');
    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (msg) {
        msg.textContent = 'Mulțumim! Adresa ta va fi adăugată la lista de newsletter (demo).';
      }
      newsletterForm.reset();
    });
  }

  const createProjectsData = (() => {
    let cache = null;

    return () => {
      if (cache) return cache;

      const projectDetails = [
        {
          id: 'project-dacia',
          title: 'Reparații la cheie apartament 3 camere – Chișinău, bd. Dacia',
          category: 'reparatii',
          location: 'Chisinau',
          address: 'bd. Dacia, sector Botanica',
          year: 2024,
          clientType: 'familie',
          description: 'Apartament cu finisaje vechi și compartimentare rigidă. Am refăcut instalațiile, am reconfigurat bucătăria și am livrat un interior modern, gata de mutat.',
          lat: 47.0105,
          lng: 28.8638,
          detailUrl: 'proiect-reparatii-apartament-dacia.html',
          hasDetail: true
        },
        {
          id: 'project-balti-apartament',
          title: 'Reparații capitală apartament 2 camere – Bălți, str. Independenței',
          category: 'reparatii',
          location: 'Balti',
          address: 'str. Independenței',
          year: 2023,
          clientType: 'proprietar',
          description: 'Spațiu cu tencuieli degradate și instalații vechi. Am făcut decopertări, refacere electrică completă și finisaje la cheie în 6 săptămâni.',
          lat: 47.7593,
          lng: 27.9289,
          detailUrl: 'proiect-reparatii-apartament-balti.html',
          hasDetail: true
        },
        {
          id: 'project-ialoveni',
          title: 'Demolare casă veche + curățare teren – Ialoveni',
          category: 'demolare',
          location: 'Ialoveni',
          address: 'str. Alexandru cel Bun',
          year: 2022,
          clientType: 'proprietar',
          description: 'Construcție veche, structură instabilă. Am organizat demolarea controlată, evacuarea deșeurilor și nivelarea terenului pentru construcție nouă.',
          lat: 46.9446,
          lng: 28.7821,
          detailUrl: 'proiect-demolare-ialoveni.html',
          hasDetail: true
        },
        {
          id: 'project-orhei',
          title: 'Demolare anexă gospodărească + evacuare – Orhei',
          category: 'demolare',
          location: 'Orhei',
          address: 'str. Vasile Mahu',
          year: 2021,
          clientType: 'proprietar',
          description: 'Anexă instabilă și risc de prăbușire. Am securizat zona, am demolat mecanizat și am eliberat curtea în 2 zile.',
          lat: 47.3836,
          lng: 28.8246,
          detailUrl: 'proiect-demolare-orhei.html',
          hasDetail: true
        },
        {
          id: 'project-balti-hala',
          title: 'Betonare fundații și plăci hală – Bălți, zonă industrială',
          category: 'betonare',
          location: 'Balti',
          address: 'zona industrială nord',
          year: 2024,
          clientType: 'companie',
          description: 'Necesitate de fundații solide pentru hală de producție. Am realizat cofraje, armare, turnare plăci și pregătire pentru structură metalică.',
          lat: 47.7702,
          lng: 27.9512,
          detailUrl: 'proiect-betonare-hala-balti.html',
          hasDetail: true
        },
        {
          id: 'project-botanica',
          title: 'Betonare platformă logistică + rampă – Chișinău, Botanica',
          category: 'betonare',
          location: 'Chisinau',
          address: 'bd. Decebal, Botanica',
          year: 2023,
          clientType: 'companie',
          description: 'Acces dificil pentru camioane. Am turnat platformă armată și rampă de încărcare, cu pantă optimizată pentru trafic intens.',
          lat: 46.9929,
          lng: 28.8664,
          detailUrl: 'proiect-betonare-platforma-botanica.html',
          hasDetail: true
        },
        {
          id: 'project-cahul',
          title: 'Betonare scări & rampe acces service auto – Cahul',
          category: 'betonare',
          location: 'Cahul',
          address: 'str. Ștefan cel Mare',
          year: 2022,
          clientType: 'companie',
          description: 'Service auto cu acces improvizat. Am proiectat și executat scări, rampă și zone de siguranță pentru trafic pietonal și auto.',
          lat: 45.9056,
          lng: 28.1943,
          detailUrl: 'proiect-betonare-cahul.html',
          hasDetail: true
        },
        {
          id: 'project-durlesti',
          title: 'Casă de la zero P+1 – suburbie Chișinău, Durlești',
          category: 'casa-zero',
          location: 'Durlesti',
          address: 'str. Cartușa',
          year: 2025,
          clientType: 'familie',
          description: 'Teren liber, proiect personalizat. Am executat fundație, structură, acoperiș și finisaje la cheie, cu predare completă.',
          lat: 47.0286,
          lng: 28.7752,
          detailUrl: 'proiect-casa-durlesti.html',
          hasDetail: true
        },
        {
          id: 'project-stauceni',
          title: 'Casă de la zero parter + mansardă – Stăuceni',
          category: 'casa-zero',
          location: 'Stauceni',
          address: 'str. Alexei Mateevici',
          year: 2023,
          clientType: 'familie',
          description: 'Casă pentru familie tânără, cu accent pe eficiență energetică. Am realizat structură, termoizolații și finisaje premium.',
          lat: 47.0973,
          lng: 28.8676,
          detailUrl: 'proiect-casa-stauceni.html',
          hasDetail: true
        },
        {
          id: 'project-birou-centru',
          title: 'Reparații birou open-space – Chișinău, Centru',
          category: 'reparatii',
          location: 'Chisinau',
          address: 'str. București, Centru',
          year: 2021,
          clientType: 'companie',
          description: 'Spațiu de birouri cu necesar de reconfigurare rapidă. Am refăcut instalațiile, iluminatul și finisajele în 3 săptămâni.',
          lat: 47.0201,
          lng: 28.8406,
          detailUrl: 'proiect-reparatii-birou-centru.html',
          hasDetail: true
        }
      ];

      const cityCenters = {
        Chisinau: { lat: 47.0105, lng: 28.8638 },
        Balti: { lat: 47.7593, lng: 27.9289 },
        Ialoveni: { lat: 46.9446, lng: 28.7821 },
        Orhei: { lat: 47.3836, lng: 28.8246 },
        Cahul: { lat: 45.9056, lng: 28.1943 },
        Stauceni: { lat: 47.0973, lng: 28.8676 },
        Durlesti: { lat: 47.0286, lng: 28.7752 },
        Ungheni: { lat: 47.2041, lng: 27.7958 },
        Comrat: { lat: 46.3002, lng: 28.6569 },
        Soroca: { lat: 48.1566, lng: 28.2849 }
      };

      const locationDistribution = [
        ...Array(56).fill('Chisinau'),
        ...Array(8).fill('Balti'),
        ...Array(5).fill('Ialoveni'),
        ...Array(5).fill('Orhei'),
        ...Array(5).fill('Cahul'),
        ...Array(4).fill('Stauceni'),
        ...Array(4).fill('Durlesti'),
        ...Array(3).fill('Ungheni'),
        ...Array(3).fill('Comrat'),
        ...Array(2).fill('Soroca')
      ];

      const categoryTemplates = {
        reparatii: ['Reparații la cheie apartament', 'Renovare birou comercial', 'Reamenajare spațiu locativ'],
        demolare: ['Demolare controlată construcție veche', 'Decopertare interioară clădire', 'Demolare anexă gospodărească'],
        betonare: ['Betonare platformă exterioară', 'Turnare placă armată', 'Betonare rampă și scări acces'],
        'casa-zero': ['Casă de la zero P+1', 'Construcție locuință familială', 'Ridicare casă modernă la roșu']
      };

      const addresses = {
        Chisinau: ['bd. Mircea cel Bătrân', 'str. Alba Iulia', 'str. Calea Ieșilor', 'str. Cuza Vodă', 'str. Sarmizegetusa', 'str. Hristo Botev'],
        Balti: ['str. Independenței', 'str. Decebal', 'str. Ștefan cel Mare'],
        Ialoveni: ['str. Alexandru cel Bun', 'str. Basarabia'],
        Orhei: ['str. Vasile Mahu', 'str. Unirii'],
        Cahul: ['str. Ștefan cel Mare', 'str. Dunării'],
        Stauceni: ['str. Alexei Mateevici', 'str. Tinereții'],
        Durlesti: ['str. Cartușa', 'str. Livezilor'],
        Ungheni: ['str. Națională', 'str. Romană'],
        Comrat: ['str. Lenin', 'str. Pobeda'],
        Soroca: ['str. Independenței', 'str. M. Kogălniceanu']
      };

      const categories = ['reparatii', 'demolare', 'betonare', 'casa-zero'];
      const clientTypes = ['familie', 'proprietar', 'companie'];

      const generatedProjects = locationDistribution.map((location, index) => {
        const category = categories[index % categories.length];
        const center = cityCenters[location];
        const addrList = addresses[location] || ['str. Principală'];
        const address = addrList[index % addrList.length];
        const year = 2021 + (index % 5);
        const lat = +(center.lat + ((index % 7) - 3) * 0.0042).toFixed(6);
        const lng = +(center.lng + ((index % 9) - 4) * 0.0053).toFixed(6);
        const titleBase = categoryTemplates[category][index % categoryTemplates[category].length];
        const cityLabel = location === 'Chisinau' ? 'Chișinău' : location === 'Balti' ? 'Bălți' : location === 'Durlesti' ? 'Durlești' : location === 'Stauceni' ? 'Stăuceni' : location;

        return {
          id: `project-auto-${index + 11}`,
          title: `${titleBase} – ${cityLabel}, ${address}`,
          category,
          location,
          address,
          year,
          clientType: clientTypes[index % clientTypes.length],
          description: 'Proiect executat complet: evaluare inițială, organizare echipă, execuție etapizată și predare la standardele agreate cu beneficiarul.',
          lat,
          lng,
          detailUrl: null,
          hasDetail: false
        };
      });

      const projectsData = [...projectDetails, ...generatedProjects].slice(0, 100);

      cache = projectsData;
      return projectsData;
    };
  })();

  // Proiecte: listă + hartă Leaflet + panel slide-in (doar pe proiecte.html)
  const projectsGrid = document.getElementById('projects-grid');
  const projectsMapEl = document.getElementById('projects-map');
  const projectFilters = document.getElementById('project-filters');

  if (projectsGrid && projectsMapEl && projectFilters && typeof L !== 'undefined') {
    const projectsData = createProjectsData();

    const categoryLabel = {
      reparatii: 'Reparații',
      demolare: 'Demolare',
      betonare: 'Betonare',
      'casa-zero': 'Casă de la zero'
    };

    const formatLocation = (location) => {
      if (location === 'Chisinau') return 'Chișinău';
      if (location === 'Balti') return 'Bălți';
      if (location === 'Durlesti') return 'Durlești';
      if (location === 'Stauceni') return 'Stăuceni';
      return location;
    };

    const categorySelect = document.getElementById('filter-category');
    const locationSelect = document.getElementById('filter-location');
    const yearSelect = document.getElementById('filter-year');

    const uniqueLocations = [...new Set(projectsData.map((p) => p.location))];
    if (locationSelect) {
      locationSelect.innerHTML = '<option value="all">Toate locațiile</option>' + uniqueLocations.map((location) => `<option value="${location}">${formatLocation(location)}</option>`).join('');
    }

    const uniqueYears = [...new Set(projectsData.map((p) => p.year))].sort((a, b) => b - a);
    if (yearSelect) {
      yearSelect.innerHTML = '<option value="all">Toți anii</option>' + uniqueYears.map((year) => `<option value="${year}">${year}</option>`).join('');
    }

    const projectPanel = document.getElementById('project-panel');
    const projectPanelBody = projectPanel ? projectPanel.querySelector('.project-panel-body') : null;
    const projectPanelContent = projectPanel ? projectPanel.querySelector('.project-panel-content') : null;
    const projectPanelClose = projectPanel ? projectPanel.querySelector('.project-panel-close') : null;
    const projectPanelOverlay = projectPanel ? projectPanel.querySelector('.project-panel-overlay') : null;

    const openProjectPanel = (projectId, source = 'list') => {
      if (!projectPanel || !projectPanelBody || !projectPanelContent) return;
      const project = projectsData.find((item) => item.id === projectId);
      if (!project) return;

      const bullets = {
        reparatii: ['Audit tehnic inițial al spațiului', 'Refacere instalații + finisaje complete', 'Predare la cheie cu verificări finale'],
        demolare: ['Plan de lucru cu măsuri de siguranță', 'Demolare etapizată și evacuare controlată', 'Curățare și pregătire teren'],
        betonare: ['Cofrare și armare după necesar', 'Turnare beton + vibrare profesională', 'Protecție și maturare pentru rezistență'],
        'casa-zero': ['Coordonare integrală de șantier', 'Execuție structură și închideri', 'Predare etapizată până la finisaje']
      };

      projectPanelBody.innerHTML = `
        <div class="project-panel-media">
          <img src="../CondruConstruct/images/placeholder.jpg" alt="${project.title}">
        </div>
        <div class="project-panel-info">
          <p class="project-panel-kicker">Detalii proiect</p>
          <h3 id="project-panel-title">${project.title}</h3>
          <div class="project-panel-meta">Categorie: ${categoryLabel[project.category]} · Locație: ${formatLocation(project.location)} · An: ${project.year} · Client: ${project.clientType}</div>
          <p>${project.description}</p>
          <ul>${(bullets[project.category] || []).map((item) => `<li>${item}</li>`).join('')}</ul>
          <div class="project-panel-actions">
            ${project.hasDetail && project.detailUrl ? `<a class="btn btn-primary" href="${project.detailUrl}">Vezi pagina proiectului</a>` : ''}
            <a class="btn btn-accent" href="contact.html">Cere o ofertă pentru o lucrare similară</a>
          </div>
        </div>
      `;

      projectPanel.classList.add('is-open');
      projectPanel.setAttribute('aria-hidden', 'false');
      projectPanelContent.focus();

      if (source === 'map' && markersById.has(projectId)) {
        const marker = markersById.get(projectId);
        if (marker) marker.openPopup();
      }
    };

    const closeProjectPanel = () => {
      if (!projectPanel) return;
      projectPanel.classList.remove('is-open');
      projectPanel.setAttribute('aria-hidden', 'true');
    };

    if (projectPanelClose) projectPanelClose.addEventListener('click', closeProjectPanel);
    if (projectPanelOverlay) projectPanelOverlay.addEventListener('click', closeProjectPanel);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && projectPanel && projectPanel.classList.contains('is-open')) {
        closeProjectPanel();
      }
    });

    const renderProjectsList = (filteredProjects) => {
      projectsGrid.innerHTML = filteredProjects.map((project) => `
        <article class="card project-card" data-id="${project.id}" data-category="${project.category}" data-location="${project.location}" data-year="${project.year}">
          <img src="../CondruConstruct/images/placeholder.jpg" alt="${project.title}">
          <h3>${project.title}</h3>
          <div class="project-meta">Categorie: ${categoryLabel[project.category]} · Locație: ${formatLocation(project.location)} · An: ${project.year} · Client: ${project.clientType}</div>
          <p class="project-summary">${project.description}</p>
          <div class="project-card-actions">
            <button type="button" class="btn btn-outline project-open-btn" data-project-id="${project.id}">Vezi detalii</button>
            <a href="contact.html" class="btn btn-accent">Solicită lucrare similară</a>
          </div>
        </article>
      `).join('');

      projectsGrid.querySelectorAll('.project-card').forEach((card) => {
        card.addEventListener('click', (event) => {
          if (event.target.closest('a, button')) return;
          openProjectPanel(card.dataset.id, 'list');
        });
      });

      projectsGrid.querySelectorAll('.project-open-btn').forEach((button) => {
        button.addEventListener('click', () => {
          openProjectPanel(button.dataset.projectId, 'list');
        });
      });
    };

    const map = L.map('projects-map', { scrollWheelZoom: true }).setView([47.0, 28.8], 8);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    const projectMarkerIcon = L.divIcon({
      className: 'project-map-marker',
      html: '<span></span>',
      iconSize: [18, 18],
      iconAnchor: [9, 9]
    });

    const markerCluster = typeof L.markerClusterGroup === 'function'
      ? L.markerClusterGroup({
          showCoverageOnHover: false,
          spiderfyOnMaxZoom: true,
          disableClusteringAtZoom: 14,
          maxClusterRadius: 45
        })
      : L.layerGroup();

    map.addLayer(markerCluster);

    const markersById = new Map();
    projectsData.forEach((project) => {
      const marker = L.marker([project.lat, project.lng], { icon: projectMarkerIcon });
      marker.bindPopup(`<strong>${project.title}</strong><br><a href="#" data-open-project="${project.id}">Vezi detalii</a>`);
      marker.on('click', () => openProjectPanel(project.id, 'map'));
      marker.on('popupopen', () => {
        const popupEl = marker.getPopup()?.getElement();
        if (!popupEl) return;
        const link = popupEl.querySelector('[data-open-project]');
        if (link) {
          link.addEventListener('click', (event) => {
            event.preventDefault();
            openProjectPanel(project.id, 'map');
          });
        }
      });
      markersById.set(project.id, marker);
    });

    const updateMapMarkers = (filteredProjects) => {
      markerCluster.clearLayers();
      const visibleMarkers = filteredProjects.map((project) => markersById.get(project.id)).filter(Boolean);
      markerCluster.addLayers(visibleMarkers);

      if (filteredProjects.length) {
        const bounds = L.latLngBounds(filteredProjects.map((project) => [project.lat, project.lng]));
        map.fitBounds(bounds, { padding: [28, 28], maxZoom: 12 });
      } else {
        map.setView([47.0, 28.8], 8);
      }
    };

    const applyFilters = () => {
      const category = categorySelect ? categorySelect.value : 'all';
      const location = locationSelect ? locationSelect.value : 'all';
      const year = yearSelect ? yearSelect.value : 'all';

      const filteredProjects = projectsData.filter((project) => {
        const matchCategory = category === 'all' || project.category === category;
        const matchLocation = location === 'all' || project.location === location;
        const matchYear = year === 'all' || String(project.year) === year;
        return matchCategory && matchLocation && matchYear;
      });

      renderProjectsList(filteredProjects);
      updateMapMarkers(filteredProjects);
      closeProjectPanel();
    };

    [categorySelect, locationSelect, yearSelect].forEach((select) => {
      if (select) select.addEventListener('change', applyFilters);
    });

    applyFilters();
  }

  const homeProjectsMapEl = document.getElementById('home-projects-map');
  if (homeProjectsMapEl && typeof L !== 'undefined') {
    const projectsData = createProjectsData();

    const categoryLabel = {
      reparatii: 'Reparații',
      demolare: 'Demolare',
      betonare: 'Betonare',
      'casa-zero': 'Casă de la zero'
    };

    const formatLocation = (location) => {
      if (location === 'Chisinau') return 'Chișinău';
      if (location === 'Balti') return 'Bălți';
      if (location === 'Durlesti') return 'Durlești';
      if (location === 'Stauceni') return 'Stăuceni';
      return location;
    };

    const projectPanel = document.getElementById('project-panel');
    const projectPanelBody = projectPanel ? projectPanel.querySelector('.project-panel-body') : null;
    const projectPanelContent = projectPanel ? projectPanel.querySelector('.project-panel-content') : null;
    const projectPanelClose = projectPanel ? projectPanel.querySelector('.project-panel-close') : null;
    const projectPanelOverlay = projectPanel ? projectPanel.querySelector('.project-panel-overlay') : null;

    const openHomeProjectPanel = (projectId) => {
      if (!projectPanel || !projectPanelBody || !projectPanelContent) return;
      const project = projectsData.find((item) => item.id === projectId);
      if (!project) return;

      const bullets = {
        reparatii: ['Audit tehnic inițial al spațiului', 'Refacere instalații + finisaje complete', 'Predare la cheie cu verificări finale'],
        demolare: ['Plan de lucru cu măsuri de siguranță', 'Demolare etapizată și evacuare controlată', 'Curățare și pregătire teren'],
        betonare: ['Cofrare și armare după necesar', 'Turnare beton + vibrare profesională', 'Protecție și maturare pentru rezistență'],
        'casa-zero': ['Coordonare integrală de șantier', 'Execuție structură și închideri', 'Predare etapizată până la finisaje']
      };

      projectPanelBody.innerHTML = `
        <div class="project-panel-media">
          <img src="../CondruConstruct/images/placeholder.jpg" alt="${project.title}">
        </div>
        <div class="project-panel-info">
          <p class="project-panel-kicker">Detalii proiect</p>
          <h3 id="project-panel-title">${project.title}</h3>
          <div class="project-panel-meta">Categorie: ${categoryLabel[project.category]} · Locație: ${formatLocation(project.location)} · An: ${project.year} · Client: ${project.clientType}</div>
          <p>${project.description}</p>
          <ul>${(bullets[project.category] || []).map((item) => `<li>${item}</li>`).join('')}</ul>
          <div class="project-panel-actions">
            ${project.hasDetail && project.detailUrl ? `<a class="btn btn-primary" href="${project.detailUrl}">Vezi pagina proiectului</a>` : ''}
            <a class="btn btn-accent" href="contact.html">Cere o ofertă pentru o lucrare similară</a>
          </div>
        </div>
      `;

      projectPanel.classList.add('is-open');
      projectPanel.setAttribute('aria-hidden', 'false');
      projectPanelContent.focus();

      if (window.innerWidth <= 768 && typeof projectPanelContent.scrollIntoView === 'function') {
        window.setTimeout(() => {
          projectPanelContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    };

    const closeHomeProjectPanel = () => {
      if (!projectPanel) return;
      projectPanel.classList.remove('is-open');
      projectPanel.setAttribute('aria-hidden', 'true');
    };

    if (projectPanelClose) projectPanelClose.addEventListener('click', closeHomeProjectPanel);
    if (projectPanelOverlay) projectPanelOverlay.addEventListener('click', closeHomeProjectPanel);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && projectPanel && projectPanel.classList.contains('is-open')) {
        closeHomeProjectPanel();
      }
    });

    const homeMap = L.map('home-projects-map', { scrollWheelZoom: false }).setView([47.0, 28.8], 7);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(homeMap);

    const projectMarkerIcon = L.divIcon({
      className: 'project-map-marker',
      html: '<span></span>',
      iconSize: [18, 18],
      iconAnchor: [9, 9]
    });

    const homeCluster = typeof L.markerClusterGroup === 'function'
      ? L.markerClusterGroup({
          showCoverageOnHover: false,
          spiderfyOnMaxZoom: true,
          disableClusteringAtZoom: 14,
          maxClusterRadius: 45
        })
      : L.layerGroup();

    homeMap.addLayer(homeCluster);

    const visibleMarkers = [];
    projectsData.forEach((project) => {
      const marker = L.marker([project.lat, project.lng], { icon: projectMarkerIcon });
      marker.bindPopup(`<strong>${project.title}</strong><br><a href="#" data-open-project="${project.id}">Vezi detalii</a>`);
      marker.on('click', () => openHomeProjectPanel(project.id));
      marker.on('popupopen', () => {
        const popupEl = marker.getPopup()?.getElement();
        if (!popupEl) return;
        const link = popupEl.querySelector('[data-open-project]');
        if (link) {
          link.addEventListener('click', (event) => {
            event.preventDefault();
            openHomeProjectPanel(project.id);
          });
        }
      });
      visibleMarkers.push(marker);
    });

    homeCluster.addLayers(visibleMarkers);

    if (visibleMarkers.length) {
      const bounds = L.latLngBounds(visibleMarkers.map((marker) => marker.getLatLng()));
      homeMap.fitBounds(bounds, { padding: [24, 24], maxZoom: 9 });
    }
  }

  // Calculator cost estimativ
  const costForm = document.getElementById('cost-calculator-form');
  if (costForm) {
    const resultEl = document.getElementById('cost-calculator-result');
    const categoryPricing = {
      reparatii: { value: 3400, currency: 'MDL', label: 'Reparații la cheie' },
      demolare: { value: 1000, currency: 'MDL', label: 'Demolari & decopertări' },
      betonare: { value: 250, currency: 'MDL', label: 'Șapă / turnare podea (ștejca)' },
      'casa-zero': { value: 890, currency: 'EUR', label: 'Casă la cheie (structură + finisaje)' }
    };

    const tipMultipliers = {
      casa: 1,
      bloc: 1.05,
      hala: 0.95
    };

    const nivelModifiers = {
      economic: 0.92,
      mediu: 1,
      premium: 1.2
    };

    const nivelLabels = {
      economic: 'Nivel economic',
      mediu: 'Nivel mediu',
      premium: 'Nivel premium'
    };

    const formatNumber = (value, currency) => {
      const options = {
        'EUR': { maximumFractionDigits: value % 1 === 0 ? 0 : 2 },
        'MDL': { maximumFractionDigits: 0 }
      };
      return value.toLocaleString('ro-RO', options[currency] || options.MDL);
    };

    const formatRange = (min, max, currency) => {
      const minStr = formatNumber(min, currency);
      const maxStr = formatNumber(max, currency);
      const label = currency === 'EUR' ? 'EUR/m²' : 'MDL/m²';
      if (currency === 'EUR') {
        const convertedMin = Math.round(min * 20);
        const convertedMax = Math.round(max * 20);
        return `${minStr} – ${maxStr} ${label} (≈ ${formatNumber(convertedMin, 'MDL')} – ${formatNumber(convertedMax, 'MDL')} MDL/m²)`;
      }
      return `${minStr} – ${maxStr} ${label} (≈ ${formatNumber(min * 0.05, 'EUR')} – ${formatNumber(max * 0.05, 'EUR')} EUR/m²)`;
    };

    costForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(costForm);
      const tip = formData.get('tip') || 'casa';
      const categorie = formData.get('categorie') || 'reparatii';
      const suprafata = parseFloat(formData.get('suprafata') || '0');
      const nivel = formData.get('nivel') || 'mediu';

      if (!suprafata || suprafata <= 0) {
        if (resultEl) resultEl.textContent = 'Introdu o suprafață validă în m².';
        return;
      }

      const pricing = categoryPricing[categorie] || categoryPricing.reparatii;
      let baza = pricing.value * (tipMultipliers[tip] || 1);
      baza *= nivelModifiers[nivel] || 1;

      const estimMin = Math.round(baza * suprafata * 0.92);
      const estimMax = Math.round(baza * suprafata * 1.08);
      const nivelText = nivelLabels[nivel] || nivelLabels.mediu;

      if (resultEl) {
        const lines = [
          `<strong>${pricing.label}</strong> · ${nivelText}`,
          `Estimare orientativă: ${formatRange(estimMin, estimMax, pricing.currency)}`,
          'Prețul afișat nu reflectă situația reală completă și poate varia foarte mult; necesită consultanță gratuită și analiza proiectului.',
          'Contactează-ne și îți dăm o ofertă personalizată în funcție de materiale, termene și complexitate.'
        ];
        resultEl.innerHTML = lines.join('<br>');
      }
    });
  }
})();
