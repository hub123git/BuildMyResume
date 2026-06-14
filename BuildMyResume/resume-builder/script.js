// ── Dynamic Entry Counters ──
let expCount = 0, eduCount = 0, projCount = 0;

// ── Add Entry Blocks ──
function addExperience() {
  const id = expCount++;
  const div = document.createElement('div');
  div.className = 'entry-block';
  div.id = `exp-${id}`;
  div.innerHTML = `
    <button class="remove-btn" onclick="removeEntry('exp-${id}')">✕</button>
    <input type="text" placeholder="Job Title" data-exp="${id}" data-field="title" oninput="update()" />
    <input type="text" placeholder="Company Name" data-exp="${id}" data-field="company" oninput="update()" />
    <input type="text" placeholder="Duration (e.g. Jun 2023 – Present)" data-exp="${id}" data-field="date" oninput="update()" />
    <textarea rows="3" placeholder="Key responsibilities or achievements..." data-exp="${id}" data-field="desc" oninput="update()"></textarea>
  `;
  document.getElementById('exp-list').appendChild(div);
}

function addEducation() {
  const id = eduCount++;
  const div = document.createElement('div');
  div.className = 'entry-block';
  div.id = `edu-${id}`;
  div.innerHTML = `
    <button class="remove-btn" onclick="removeEntry('edu-${id}')">✕</button>
    <input type="text" placeholder="Degree / Qualification" data-edu="${id}" data-field="degree" oninput="update()" />
    <input type="text" placeholder="Institution Name" data-edu="${id}" data-field="school" oninput="update()" />
    <input type="text" placeholder="Year (e.g. 2020 – 2024)" data-edu="${id}" data-field="year" oninput="update()" />
  `;
  document.getElementById('edu-list').appendChild(div);
}

function addProject() {
  const id = projCount++;
  const div = document.createElement('div');
  div.className = 'entry-block';
  div.id = `proj-${id}`;
  div.innerHTML = `
    <button class="remove-btn" onclick="removeEntry('proj-${id}')">✕</button>
    <input type="text" placeholder="Project Name" data-proj="${id}" data-field="name" oninput="update()" />
    <input type="text" placeholder="Technologies Used" data-proj="${id}" data-field="tech" oninput="update()" />
    <textarea rows="2" placeholder="Brief description..." data-proj="${id}" data-field="desc" oninput="update()"></textarea>
    <input type="text" placeholder="GitHub / Live Link (optional)" data-proj="${id}" data-field="link" oninput="update()" />
  `;
  document.getElementById('proj-list').appendChild(div);
}

function removeEntry(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
  update();
}

// ── Collect Data ──
function getData() {
  const get = id => (document.getElementById(id) || {}).value || '';

  // Experience
  const expItems = [];
  document.querySelectorAll('[data-exp]').forEach(el => {
    const id = el.dataset.exp;
    if (!expItems[id]) expItems[id] = {};
    expItems[id][el.dataset.field] = el.value;
  });

  // Education
  const eduItems = [];
  document.querySelectorAll('[data-edu]').forEach(el => {
    const id = el.dataset.edu;
    if (!eduItems[id]) eduItems[id] = {};
    eduItems[id][el.dataset.field] = el.value;
  });

  // Projects
  const projItems = [];
  document.querySelectorAll('[data-proj]').forEach(el => {
    const id = el.dataset.proj;
    if (!projItems[id]) projItems[id] = {};
    projItems[id][el.dataset.field] = el.value;
  });

  return {
    name: get('name'),
    role: get('role'),
    email: get('email'),
    phone: get('phone'),
    location: get('location'),
    linkedin: get('linkedin'),
    github: get('github'),
    summary: get('summary'),
    skills: get('skills'),
    exp: expItems.filter(Boolean),
    edu: eduItems.filter(Boolean),
    proj: projItems.filter(Boolean),
  };
}

// ── Update Preview ──
function update() {
  const d = getData();

  // Header
  document.getElementById('prev-name').textContent = d.name || 'Your Name';
  document.getElementById('prev-role').textContent = d.role || 'Job Title';

  // Contact
  const contactParts = [];
  if (d.email) contactParts.push(`📧 ${d.email}`);
  if (d.phone) contactParts.push(`📞 ${d.phone}`);
  if (d.location) contactParts.push(`📍 ${d.location}`);
  if (d.linkedin) contactParts.push(`<a href="${d.linkedin}" target="_blank">LinkedIn</a>`);
  if (d.github) contactParts.push(`<a href="${d.github}" target="_blank">GitHub</a>`);
  document.getElementById('prev-contact').innerHTML = contactParts.map(p => `<span>${p}</span>`).join('');

  // Summary
  const summarySection = document.getElementById('prev-summary-section');
  document.getElementById('prev-summary').textContent = d.summary;
  summarySection.style.display = d.summary ? '' : 'none';

  // Experience
  const expSection = document.getElementById('prev-exp-section');
  const expHTML = d.exp.map(e => `
    <div class="exp-item">
      <div class="item-top">
        <span class="item-title">${e.title || ''}</span>
        <span class="item-date">${e.date || ''}</span>
      </div>
      <div class="item-subtitle">${e.company || ''}</div>
      ${e.desc ? `<div class="item-desc">${e.desc.replace(/\n/g,'<br/>')}</div>` : ''}
    </div>
  `).join('');
  document.getElementById('prev-exp').innerHTML = expHTML;
  expSection.style.display = d.exp.length ? '' : 'none';

  // Education
  const eduSection = document.getElementById('prev-edu-section');
  const eduHTML = d.edu.map(e => `
    <div class="edu-item">
      <div class="item-top">
        <span class="item-title">${e.degree || ''}</span>
        <span class="item-date">${e.year || ''}</span>
      </div>
      <div class="item-subtitle">${e.school || ''}</div>
    </div>
  `).join('');
  document.getElementById('prev-edu').innerHTML = eduHTML;
  eduSection.style.display = d.edu.length ? '' : 'none';

  // Skills
  const skillsSection = document.getElementById('prev-skills-section');
  if (d.skills) {
    const tags = d.skills.split(',').map(s => s.trim()).filter(Boolean);
    document.getElementById('prev-skills').innerHTML = tags.map(t => `<span class="skill-tag">${t}</span>`).join('');
    skillsSection.style.display = '';
  } else {
    skillsSection.style.display = 'none';
  }

  // Projects
  const projSection = document.getElementById('prev-proj-section');
  const projHTML = d.proj.map(p => `
    <div class="proj-item">
      <div class="item-top">
        <span class="item-title">${p.name || ''}</span>
        ${p.link ? `<a href="${p.link}" target="_blank" style="font-size:0.75rem;color:#1a3a5c;">${p.link.replace(/https?:\/\//,'')}</a>` : ''}
      </div>
      ${p.tech ? `<div class="item-subtitle">${p.tech}</div>` : ''}
      ${p.desc ? `<div class="item-desc">${p.desc}</div>` : ''}
    </div>
  `).join('');
  document.getElementById('prev-proj').innerHTML = projHTML;
  projSection.style.display = d.proj.length ? '' : 'none';
}

// ── Download PDF ──
function downloadPDF() {
  const name = document.getElementById('name').value || 'resume';
  const originalTitle = document.title;
  document.title = `${name}_Resume`;

  // Hide the form, show only the preview
  const formPanel = document.querySelector('.form-panel');
  const header = document.querySelector('header');
  formPanel.style.display = 'none';
  header.style.display = 'none';
  document.querySelector('main').style.gridTemplateColumns = '1fr';
  document.querySelector('.preview-panel').style.background = '#fff';
  document.querySelector('.preview-panel').style.padding = '0';
  document.querySelector('.preview-panel').style.justifyContent = 'flex-start';
  document.querySelector('.resume').style.boxShadow = 'none';
  document.querySelector('.resume').style.width = '100%';

  window.print();

  // Restore
  formPanel.style.display = '';
  header.style.display = '';
  document.querySelector('main').style.gridTemplateColumns = '';
  document.querySelector('.preview-panel').style.background = '';
  document.querySelector('.preview-panel').style.padding = '';
  document.querySelector('.preview-panel').style.justifyContent = '';
  document.querySelector('.resume').style.boxShadow = '';
  document.querySelector('.resume').style.width = '';
  document.title = originalTitle;
}

// ── Init ──
update();
