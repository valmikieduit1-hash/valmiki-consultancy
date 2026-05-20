// ===== VALMIKI GROUP ADMIN PANEL - CMS ENGINE =====

// --- Default Data ---
const defaultData = {
  credentials: { user: 'admin', pass: 'valmiki2025' },
  hero: {
    badge: 'Trusted by 1,00,000+ Students Worldwide',
    title1: 'Transform Your Future with',
    title2: 'Global Education',
    title3: 'Opportunities',
    sub: 'Trusted Overseas Education & Immigration Experts Since 2001. Your journey to a world-class degree starts here.',
    btn1: 'Book Free Counseling',
    btn2: 'Explore Countries',
    stats: [
      { val: '100000', suf: '+', label: 'Students Guided' },
      { val: '350', suf: '+', label: 'University Partners' },
      { val: '24', suf: '+', label: 'Years Experience' },
      { val: '93', suf: '%', label: 'Visa Success Rate' }
    ]
  },
  services: [
    { title: 'Study Abroad', desc: 'Expert guidance to find the perfect university and program across 10+ countries worldwide.' },
    { title: 'Immigration', desc: 'Complete immigration support for PR, work visas, tourist visas & dependent visas across the globe.' },
    { title: 'Visa Assistance', desc: 'Streamlined visa application process with 93% success rate and dedicated documentation support.' },
    { title: 'Test Preparation', desc: 'IELTS, PTE, TOEFL, GRE, GMAT & SAT coaching with expert trainers and proven methodologies.' },
    { title: 'Scholarships', desc: 'Access exclusive scholarship opportunities worth thousands of dollars at top global universities.' },
    { title: 'Education Loans', desc: 'Hassle-free education loan assistance with partnerships across major banks and NBFCs.' },
    { title: 'SOP Guidance', desc: 'Compelling SOPs, LORs and personal statements crafted by experienced content specialists.' },
    { title: 'Career Counseling', desc: 'Personalized career roadmaps aligned with your academic profile and professional aspirations.' }
  ],
  testimonials: [
    { name: 'Rahul Patel', initials: 'RP', course: 'MS in Computer Science', country: 'USA', flag: '&#127482;&#127480;', uni: 'Arizona State University', text: 'Valmiki Group made my dream of studying at Arizona State University a reality. Their guidance through the visa process was exceptional. Highly recommend!' },
    { name: 'Priya Sharma', initials: 'PS', course: 'MBA in International Business', country: 'UK', flag: '&#127468;&#127463;', uni: 'University of Birmingham', text: 'The team helped me secure a scholarship at the University of Birmingham. Their SOP review was incredibly thorough and made all the difference.' },
    { name: 'Aditya Kumar', initials: 'AK', course: 'Bachelor of Engineering', country: 'Canada', flag: '&#127464;&#127462;', uni: 'University of Toronto', text: 'Got my study permit approved in just 3 weeks! The documentation support from Valmiki Group was meticulous. Now studying at University of Toronto.' },
    { name: 'Sneha Krishnan', initials: 'SK', course: 'Master of Data Science', country: 'Australia', flag: '&#127462;&#127482;', uni: 'University of Melbourne', text: 'From IELTS prep to university admission to visa - Valmiki Group handled everything. Their one-stop solution saved me so much time and stress.' },
    { name: 'Vikram Reddy', initials: 'VR', course: 'MS in Mechanical Eng', country: 'Germany', flag: '&#127465;&#127466;', uni: 'TU Munich', text: 'Studying in Germany with almost zero tuition! Valmiki Group guided me through the entire process including blocked account setup. Excellent service!' }
  ],
  events: [
    { type: 'Education Fair', title: 'Global University Expo 2026', desc: 'Meet representatives from 50+ universities across USA, UK, Canada & Australia.', date: '2026-06-15T10:00:00', location: 'Secunderabad' },
    { type: 'Webinar', title: 'Study in Canada: 2026 Intake Guide', desc: 'Everything you need to know about September 2026 intake, scholarships & visa updates.', date: '2026-05-28T18:00:00', location: 'Online (Zoom)' },
    { type: 'Spot Assessment', title: 'UK University Spot Admissions', desc: 'Get on-the-spot offers from top UK universities. Bring your documents and transcripts.', date: '2026-07-05T10:00:00', location: 'Jubilee Hills' }
  ],
  blog: [
    { cat: 'Visa Updates', title: 'UK Graduate Route Visa 2026: Everything You Need to Know', desc: 'The UK Graduate Route allows international students to stay and work for 2 years after graduation.', date: 'May 15, 2026', read: '5 min read', flag: '&#127468;&#127463;' },
    { cat: 'Study Abroad', title: 'Top 10 Universities in Canada for Indian Students in 2026', desc: 'Canada remains the top choice for Indian students. Discover the best universities for engineering, IT, and business.', date: 'May 10, 2026', read: '7 min read', flag: '&#127464;&#127462;' },
    { cat: 'Scholarships', title: 'Full Scholarships in USA for Indian Students: 2026 Guide', desc: 'Explore fully-funded scholarships for masters and PhD programs in the United States.', date: 'May 5, 2026', read: '8 min read', flag: '&#127482;&#127480;' },
    { cat: 'Country Guide', title: 'Why Study in Germany? Free Tuition & Career Opportunities', desc: 'Germany offers nearly free education at public universities. Learn about programs and career prospects.', date: 'Apr 28, 2026', read: '6 min read', flag: '&#127465;&#127466;' },
    { cat: 'Test Prep', title: 'IELTS vs PTE: Which English Test Should You Take in 2026?', desc: 'A detailed comparison of IELTS and PTE Academic covering scoring, acceptance, and difficulty.', date: 'Apr 20, 2026', read: '6 min read', flag: '&#128218;' },
    { cat: 'Career Tips', title: 'How to Write a Winning SOP for Fall 2026 Admissions', desc: 'Your Statement of Purpose can make or break your application. Here are expert tips.', date: 'Apr 15, 2026', read: '10 min read', flag: '&#128188;' }
  ],
  contact: {
    phone1: '+91-9090 4747 77', phone2: '+91-9090 4242 22', phone3: '040-2789-9994',
    email: 'enquiry@valmikigroup.com', whatsapp: '919090474777',
    branches: [
      { name: 'Secunderabad (Head Office)', addr: 'Valmiki Group, Secunderabad, Hyderabad, Telangana, India' },
      { name: 'Somajiguda Branch', addr: 'Valmiki Group, Somajiguda, Hyderabad, Telangana, India' },
      { name: 'Jubilee Hills Branch', addr: 'Valmiki Group, Jubilee Hills, Hyderabad, Telangana, India' }
    ],
    social: { fb: '', ig: '', li: '', yt: '' }
  },
  seo: {
    title: 'Valmiki Group | Premier Overseas Education & Immigration Consultants Since 2001',
    desc: 'Valmiki Group - Trusted overseas education consultants in Hyderabad. Study abroad in USA, UK, Canada, Australia.',
    keywords: 'overseas education consultants Hyderabad, study abroad, USA student visa',
    ogTitle: 'Valmiki Group | Global Education & Immigration Experts',
    ogDesc: 'Transform your future with 24+ years of expertise in overseas education.',
    canonical: 'https://www.valmikigroup.com',
    gaId: '', gtmId: '', fbPixel: ''
  },
  pages: {}
};

// --- Storage Helpers ---
function getData() {
  const stored = localStorage.getItem('valmikiCMS');
  if (stored) {
    try { return JSON.parse(stored); } catch(e) { return { ...defaultData }; }
  }
  return { ...defaultData };
}
function saveData(data) {
  localStorage.setItem('valmikiCMS', JSON.stringify(data));
}
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// --- Login ---
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = getData();
  const creds = data.credentials || defaultData.credentials;
  const user = document.getElementById('loginUser').value;
  const pass = document.getElementById('loginPass').value;
  if (user === creds.user && pass === creds.pass) {
    sessionStorage.setItem('valmikiAdmin', 'true');
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'flex';
    loadAllEditors();
  } else {
    alert('Invalid credentials. Please try again.');
  }
});

// Auto-login if session active
if (sessionStorage.getItem('valmikiAdmin') === 'true') {
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('adminDashboard').style.display = 'flex';
  setTimeout(loadAllEditors, 100);
}

function logout() {
  sessionStorage.removeItem('valmikiAdmin');
  location.reload();
}

function updateCredentials() {
  const pass = document.getElementById('settingsPass').value;
  const confirm = document.getElementById('settingsPassConfirm').value;
  if (!pass) { alert('Please enter a new password'); return; }
  if (pass !== confirm) { alert('Passwords do not match'); return; }
  const data = getData();
  data.credentials = { user: document.getElementById('settingsUser').value || 'admin', pass: pass };
  saveData(data);
  showToast('Credentials updated successfully');
}

// --- Panel Navigation ---
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const panel = item.dataset.panel;
    switchPanel(panel);
    // Close mobile sidebar
    document.querySelector('.sidebar').classList.remove('open');
  });
});

function switchPanel(name) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const panel = document.getElementById('panel-' + name);
  if (panel) panel.classList.add('active');
  const nav = document.querySelector(`[data-panel="${name}"]`);
  if (nav) nav.classList.add('active');
  const titles = {
    dashboard: 'Dashboard', hero: 'Hero Section', services: 'Services',
    countries: 'Countries', testimonials: 'Testimonials', events: 'Events & Webinars',
    blog: 'Blog Posts', pages: 'Page Content', media: 'Media Library',
    contact: 'Contact Info', seo: 'SEO Settings', settings: 'Settings'
  };
  document.getElementById('panelTitle').textContent = titles[name] || name;
}

// --- Load All Editors ---
function loadAllEditors() {
  const data = getData();
  loadHeroEditor(data);
  loadServicesEditor(data);
  loadTestimonialsEditor(data);
  loadEventsEditor(data);
  loadBlogEditor(data);
  loadContactEditor(data);
  loadSeoEditor(data);
  loadPageContent();
}

// --- Hero Editor ---
function loadHeroEditor(data) {
  const h = data.hero || defaultData.hero;
  document.getElementById('heroBadge').value = h.badge;
  document.getElementById('heroTitle1').value = h.title1;
  document.getElementById('heroTitle2').value = h.title2;
  document.getElementById('heroTitle3').value = h.title3;
  document.getElementById('heroSub').value = h.sub;
  document.getElementById('heroBtn1').value = h.btn1;
  document.getElementById('heroBtn2').value = h.btn2;
  if (h.stats) {
    ['1','2','3','4'].forEach((n, i) => {
      if (h.stats[i]) {
        const valEl = document.getElementById('heroStat'+n+'Val');
        const lblEl = document.getElementById('heroStat'+n+'Lbl');
        if (valEl) valEl.value = h.stats[i].val;
        if (lblEl) lblEl.value = h.stats[i].label;
      }
    });
  }
}

function applyHeroChanges() {
  const data = getData();
  data.hero = {
    badge: document.getElementById('heroBadge').value,
    title1: document.getElementById('heroTitle1').value,
    title2: document.getElementById('heroTitle2').value,
    title3: document.getElementById('heroTitle3').value,
    sub: document.getElementById('heroSub').value,
    btn1: document.getElementById('heroBtn1').value,
    btn2: document.getElementById('heroBtn2').value,
    stats: [
      { val: document.getElementById('heroStat1Val').value, suf: document.getElementById('heroStat1Suf')?.value || '+', label: document.getElementById('heroStat1Lbl').value },
      { val: document.getElementById('heroStat2Val').value, suf: '+', label: document.getElementById('heroStat2Lbl').value },
      { val: document.getElementById('heroStat3Val').value, suf: '+', label: document.getElementById('heroStat3Lbl').value },
      { val: document.getElementById('heroStat4Val').value, suf: '%', label: document.getElementById('heroStat4Lbl').value }
    ]
  };
  saveData(data);
  showToast('Hero section saved! Refresh the main website to see changes.');
}

// --- Services Editor ---
function loadServicesEditor(data) {
  const services = data.services || defaultData.services;
  const container = document.getElementById('servicesEditor');
  container.innerHTML = services.map((s, i) => `
    <div class="editor-item">
      <div class="editor-item-header"><h4>Service ${i + 1}</h4><button class="btn-remove" onclick="removeService(${i})">Remove</button></div>
      <div class="form-group"><label>Title</label><input type="text" id="svc-title-${i}" value="${escHtml(s.title)}"></div>
      <div class="form-group"><label>Description</label><textarea id="svc-desc-${i}" rows="3">${escHtml(s.desc)}</textarea></div>
    </div>
  `).join('');
}

function addService() {
  const data = getData();
  if (!data.services) data.services = [...defaultData.services];
  data.services.push({ title: 'New Service', desc: 'Description of the new service.' });
  saveData(data);
  loadServicesEditor(data);
  showToast('Service added');
}

function removeService(i) {
  if (!confirm('Remove this service?')) return;
  const data = getData();
  data.services.splice(i, 1);
  saveData(data);
  loadServicesEditor(data);
  showToast('Service removed');
}

function applyServicesChanges() {
  const data = getData();
  const count = data.services ? data.services.length : defaultData.services.length;
  data.services = [];
  for (let i = 0; i < count; i++) {
    const titleEl = document.getElementById('svc-title-' + i);
    const descEl = document.getElementById('svc-desc-' + i);
    if (titleEl && descEl) {
      data.services.push({ title: titleEl.value, desc: descEl.value });
    }
  }
  saveData(data);
  showToast('Services saved!');
}

// --- Testimonials Editor ---
function loadTestimonialsEditor(data) {
  const items = data.testimonials || defaultData.testimonials;
  const container = document.getElementById('testimonialsEditor');
  container.innerHTML = items.map((t, i) => `
    <div class="editor-item">
      <div class="editor-item-header"><h4>${escHtml(t.name)}</h4><button class="btn-remove" onclick="removeTestimonial(${i})">Remove</button></div>
      <div class="form-group"><label>Student Name</label><input type="text" id="test-name-${i}" value="${escHtml(t.name)}"></div>
      <div class="form-group"><label>Initials</label><input type="text" id="test-init-${i}" value="${escHtml(t.initials)}" maxlength="2"></div>
      <div class="form-group"><label>Course</label><input type="text" id="test-course-${i}" value="${escHtml(t.course)}"></div>
      <div class="form-group"><label>Country</label><input type="text" id="test-country-${i}" value="${escHtml(t.country)}"></div>
      <div class="form-group"><label>University</label><input type="text" id="test-uni-${i}" value="${escHtml(t.uni)}"></div>
      <div class="form-group"><label>Testimonial Text</label><textarea id="test-text-${i}" rows="3">${escHtml(t.text)}</textarea></div>
    </div>
  `).join('');
}

function addTestimonial() {
  const data = getData();
  if (!data.testimonials) data.testimonials = [...defaultData.testimonials];
  data.testimonials.push({ name: 'Student Name', initials: 'SN', course: 'Course Name', country: 'Country', flag: '&#127758;', uni: 'University Name', text: 'Testimonial text here...' });
  saveData(data);
  loadTestimonialsEditor(data);
  showToast('Testimonial added');
}

function removeTestimonial(i) {
  if (!confirm('Remove this testimonial?')) return;
  const data = getData();
  data.testimonials.splice(i, 1);
  saveData(data);
  loadTestimonialsEditor(data);
  showToast('Testimonial removed');
}

function applyTestimonialsChanges() {
  const data = getData();
  const count = data.testimonials ? data.testimonials.length : defaultData.testimonials.length;
  data.testimonials = [];
  for (let i = 0; i < count; i++) {
    const el = document.getElementById('test-name-' + i);
    if (!el) continue;
    data.testimonials.push({
      name: el.value,
      initials: document.getElementById('test-init-' + i).value,
      course: document.getElementById('test-course-' + i).value,
      country: document.getElementById('test-country-' + i).value,
      flag: '&#127758;',
      uni: document.getElementById('test-uni-' + i).value,
      text: document.getElementById('test-text-' + i).value
    });
  }
  saveData(data);
  showToast('Testimonials saved!');
}

// --- Events Editor ---
function loadEventsEditor(data) {
  const items = data.events || defaultData.events;
  const container = document.getElementById('eventsEditor');
  container.innerHTML = items.map((ev, i) => `
    <div class="editor-item">
      <div class="editor-item-header"><h4>${escHtml(ev.title)}</h4><button class="btn-remove" onclick="removeEvent(${i})">Remove</button></div>
      <div class="form-group"><label>Event Type</label><input type="text" id="evt-type-${i}" value="${escHtml(ev.type)}"></div>
      <div class="form-group"><label>Title</label><input type="text" id="evt-title-${i}" value="${escHtml(ev.title)}"></div>
      <div class="form-group"><label>Description</label><textarea id="evt-desc-${i}" rows="2">${escHtml(ev.desc)}</textarea></div>
      <div class="form-group"><label>Date & Time</label><input type="datetime-local" id="evt-date-${i}" value="${ev.date ? ev.date.slice(0,16) : ''}"></div>
      <div class="form-group"><label>Location</label><input type="text" id="evt-loc-${i}" value="${escHtml(ev.location)}"></div>
    </div>
  `).join('');
}

function addEvent() {
  const data = getData();
  if (!data.events) data.events = [...defaultData.events];
  data.events.push({ type: 'Event', title: 'New Event', desc: 'Event description.', date: '2026-09-01T10:00', location: 'Hyderabad' });
  saveData(data);
  loadEventsEditor(data);
  showToast('Event added');
}

function removeEvent(i) {
  if (!confirm('Remove this event?')) return;
  const data = getData();
  data.events.splice(i, 1);
  saveData(data);
  loadEventsEditor(data);
  showToast('Event removed');
}

function applyEventsChanges() {
  const data = getData();
  const count = data.events ? data.events.length : defaultData.events.length;
  data.events = [];
  for (let i = 0; i < count; i++) {
    const el = document.getElementById('evt-title-' + i);
    if (!el) continue;
    data.events.push({
      type: document.getElementById('evt-type-' + i).value,
      title: el.value,
      desc: document.getElementById('evt-desc-' + i).value,
      date: document.getElementById('evt-date-' + i).value,
      location: document.getElementById('evt-loc-' + i).value
    });
  }
  saveData(data);
  showToast('Events saved!');
}

// --- Blog Editor ---
function loadBlogEditor(data) {
  const items = data.blog || defaultData.blog;
  const container = document.getElementById('blogEditor');
  container.innerHTML = items.map((b, i) => `
    <div class="editor-item">
      <div class="editor-item-header"><h4>${escHtml(b.title)}</h4><button class="btn-remove" onclick="removeBlog(${i})">Remove</button></div>
      <div class="form-group"><label>Category</label><input type="text" id="blog-cat-${i}" value="${escHtml(b.cat)}"></div>
      <div class="form-group"><label>Title</label><input type="text" id="blog-title-${i}" value="${escHtml(b.title)}"></div>
      <div class="form-group"><label>Description</label><textarea id="blog-desc-${i}" rows="3">${escHtml(b.desc)}</textarea></div>
      <div class="form-group"><label>Date</label><input type="text" id="blog-date-${i}" value="${escHtml(b.date)}"></div>
      <div class="form-group"><label>Read Time</label><input type="text" id="blog-read-${i}" value="${escHtml(b.read)}"></div>
    </div>
  `).join('');
}

function addBlogPost() {
  const data = getData();
  if (!data.blog) data.blog = [...defaultData.blog];
  data.blog.unshift({ cat: 'General', title: 'New Blog Post', desc: 'Blog post description.', date: 'May 19, 2026', read: '5 min read', flag: '&#128218;' });
  saveData(data);
  loadBlogEditor(data);
  showToast('Blog post added');
}

function removeBlog(i) {
  if (!confirm('Remove this blog post?')) return;
  const data = getData();
  data.blog.splice(i, 1);
  saveData(data);
  loadBlogEditor(data);
  showToast('Blog post removed');
}

function applyBlogChanges() {
  const data = getData();
  const count = data.blog ? data.blog.length : defaultData.blog.length;
  data.blog = [];
  for (let i = 0; i < count; i++) {
    const el = document.getElementById('blog-title-' + i);
    if (!el) continue;
    data.blog.push({
      cat: document.getElementById('blog-cat-' + i).value,
      title: el.value,
      desc: document.getElementById('blog-desc-' + i).value,
      date: document.getElementById('blog-date-' + i).value,
      read: document.getElementById('blog-read-' + i).value,
      flag: '&#128218;'
    });
  }
  saveData(data);
  showToast('Blog posts saved!');
}

// --- Contact Editor ---
function loadContactEditor(data) {
  const c = data.contact || defaultData.contact;
  document.getElementById('phone1').value = c.phone1;
  document.getElementById('phone2').value = c.phone2;
  document.getElementById('phone3').value = c.phone3;
  document.getElementById('contactEmail').value = c.email;
  document.getElementById('whatsapp').value = c.whatsapp;
  if (c.branches) {
    document.getElementById('branch1Name').value = c.branches[0]?.name || '';
    document.getElementById('branch1Addr').value = c.branches[0]?.addr || '';
    document.getElementById('branch2Name').value = c.branches[1]?.name || '';
    document.getElementById('branch2Addr').value = c.branches[1]?.addr || '';
    document.getElementById('branch3Name').value = c.branches[2]?.name || '';
    document.getElementById('branch3Addr').value = c.branches[2]?.addr || '';
  }
  if (c.social) {
    document.getElementById('socialFb').value = c.social.fb || '';
    document.getElementById('socialIg').value = c.social.ig || '';
    document.getElementById('socialLi').value = c.social.li || '';
    document.getElementById('socialYt').value = c.social.yt || '';
  }
}

function applyContactChanges() {
  const data = getData();
  data.contact = {
    phone1: document.getElementById('phone1').value,
    phone2: document.getElementById('phone2').value,
    phone3: document.getElementById('phone3').value,
    email: document.getElementById('contactEmail').value,
    whatsapp: document.getElementById('whatsapp').value,
    branches: [
      { name: document.getElementById('branch1Name').value, addr: document.getElementById('branch1Addr').value },
      { name: document.getElementById('branch2Name').value, addr: document.getElementById('branch2Addr').value },
      { name: document.getElementById('branch3Name').value, addr: document.getElementById('branch3Addr').value }
    ],
    social: {
      fb: document.getElementById('socialFb').value,
      ig: document.getElementById('socialIg').value,
      li: document.getElementById('socialLi').value,
      yt: document.getElementById('socialYt').value
    }
  };
  saveData(data);
  showToast('Contact info saved!');
}

// --- SEO Editor ---
function loadSeoEditor(data) {
  const s = data.seo || defaultData.seo;
  document.getElementById('seoTitle').value = s.title;
  document.getElementById('seoDesc').value = s.desc;
  document.getElementById('seoKeywords').value = s.keywords;
  document.getElementById('ogTitle').value = s.ogTitle;
  document.getElementById('ogDesc').value = s.ogDesc;
  document.getElementById('canonicalUrl').value = s.canonical;
  document.getElementById('gaId').value = s.gaId || '';
  document.getElementById('gtmId').value = s.gtmId || '';
  document.getElementById('fbPixel').value = s.fbPixel || '';
}

function applySeoChanges() {
  const data = getData();
  data.seo = {
    title: document.getElementById('seoTitle').value,
    desc: document.getElementById('seoDesc').value,
    keywords: document.getElementById('seoKeywords').value,
    ogTitle: document.getElementById('ogTitle').value,
    ogDesc: document.getElementById('ogDesc').value,
    canonical: document.getElementById('canonicalUrl').value,
    gaId: document.getElementById('gaId').value,
    gtmId: document.getElementById('gtmId').value,
    fbPixel: document.getElementById('fbPixel').value
  };
  saveData(data);
  showToast('SEO settings saved!');
}

// --- Page Content Editor ---
function loadPageContent() {
  const data = getData();
  const page = document.getElementById('pageSelector').value;
  const editor = document.getElementById('pageEditor');
  const htmlEditor = document.getElementById('pageHtmlEditor');
  // Load saved page content or default from pageTemplates
  let content = '';
  if (data.pages && data.pages[page]) {
    content = data.pages[page];
  } else {
    // Use placeholder
    content = '<p>Page content for <strong>' + page + '</strong>. Edit this content using the toolbar above or switch to HTML mode for advanced editing.</p><p>To load the default template, visit the main website and the page templates will render automatically.</p>';
  }
  editor.innerHTML = content;
  htmlEditor.value = content;
}

function applyPageChanges() {
  const data = getData();
  const page = document.getElementById('pageSelector').value;
  const htmlEditor = document.getElementById('pageHtmlEditor');
  const editor = document.getElementById('pageEditor');
  if (!data.pages) data.pages = {};
  // Use whichever is visible
  if (htmlEditor.style.display !== 'none') {
    data.pages[page] = htmlEditor.value;
  } else {
    data.pages[page] = editor.innerHTML;
  }
  saveData(data);
  showToast('Page content saved for: ' + page);
}

function formatDoc(cmd, val) {
  document.execCommand(cmd, false, val || null);
  document.getElementById('pageEditor').focus();
}

let htmlViewActive = false;
function toggleHtmlView() {
  const editor = document.getElementById('pageEditor');
  const html = document.getElementById('pageHtmlEditor');
  if (!htmlViewActive) {
    html.value = editor.innerHTML;
    editor.style.display = 'none';
    html.style.display = 'block';
    htmlViewActive = true;
  } else {
    editor.innerHTML = html.value;
    html.style.display = 'none';
    editor.style.display = 'block';
    htmlViewActive = false;
  }
}

// --- Countries Editor (read-only view with edit) ---
(function(){
  const panel = document.getElementById('panel-countries');
  if (!panel) return;
  // Will be populated by loadAllEditors
})();

// --- Media Library ---
function handleMediaUpload(files) {
  const grid = document.getElementById('mediaGrid');
  Array.from(files).forEach(file => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const item = document.createElement('div');
      item.className = 'media-item';
      item.onclick = () => copyMediaName(file.name);
      item.innerHTML = `<img src="${e.target.result}" alt="${file.name}"><span>${file.name}</span>`;
      grid.appendChild(item);

      // Store in localStorage
      const data = getData();
      if (!data.media) data.media = [];
      data.media.push({ name: file.name, data: e.target.result });
      saveData(data);
    };
    reader.readAsDataURL(file);
  });
  showToast(files.length + ' image(s) uploaded');
}

function copyMediaName(name) {
  navigator.clipboard.writeText(name).then(() => {
    showToast('Copied: ' + name);
  }).catch(() => {
    showToast('Filename: ' + name);
  });
}

function previewImage(input, previewId, defaultSrc) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    document.getElementById(previewId).src = e.target.result;
    // Save to media storage
    const data = getData();
    if (!data.media) data.media = [];
    data.media.push({ name: defaultSrc, data: e.target.result });
    saveData(data);
    showToast('Image updated');
  };
  reader.readAsDataURL(file);
}

// --- Save All ---
function saveAllContent() {
  // Collect all panel data
  applyHeroChanges();
  applyServicesChanges();
  applyTestimonialsChanges();
  applyEventsChanges();
  applyBlogChanges();
  applyContactChanges();
  applySeoChanges();
  showToast('All changes saved successfully!');
}

// --- Export / Import ---
function exportAllData() {
  const data = getData();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'valmiki-cms-backup-' + new Date().toISOString().slice(0,10) + '.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Data exported successfully');
}

function importData(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      saveData(data);
      loadAllEditors();
      showToast('Data imported successfully');
    } catch(err) {
      alert('Invalid JSON file. Please use a file exported from this admin panel.');
    }
  };
  reader.readAsText(file);
}

// --- Helpers ---
function escHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// --- Load Countries into Editor ---
function loadCountriesEditor() {
  const countries = ['USA', 'UK', 'Canada', 'Australia', 'Germany', 'Ireland', 'New Zealand', 'Singapore', 'Dubai', 'Europe'];
  const keys = ['usa', 'uk', 'canada', 'australia', 'germany', 'ireland', 'nz', 'singapore', 'dubai', 'europe'];
  const container = document.getElementById('countriesEditor');
  if (!container) return;
  container.innerHTML = countries.map((c, i) => `
    <div class="editor-item">
      <div class="editor-item-header"><h4>${c}</h4></div>
      <p style="font-size:13px;color:var(--text-muted);margin-bottom:8px;">Country data is managed in <code>pages.js</code> file. Edit the <code>countryData.${keys[i]}</code> object to change tuition, work rights, universities, and other details for ${c}.</p>
      <button onclick="switchPanel('pages')" class="btn-outline" style="font-size:13px;padding:8px 16px;">Edit Page Content</button>
    </div>
  `).join('');
}

// Run on load
setTimeout(loadCountriesEditor, 200);
