// Global
let isSubmitting = false;

// Elements
const contactForm = document.getElementById('contactForm');
const feedbackForm = document.getElementById('feedbackForm');
const statusMessages = document.getElementById('statusMessages');
const apiResults = document.getElementById('apiResults');
const ratingSlider = document.getElementById('rating');
const ratingValue = document.getElementById('ratingValue');

// Init
document.addEventListener('DOMContentLoaded', () => {
  ratingSlider.addEventListener('input', () => { ratingValue.textContent = ratingSlider.value; });
  setupEventListeners();
});

function setupEventListeners() {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    await submitContactForm();
  });

  feedbackForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    await submitFeedbackForm();
  });

  // realtime validation
  ['name','email','subject','message','phone','company'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => {
      const { isValid, message } = validateField(id, el.value);
      setFieldValidity(id, isValid, message);
    });
  });
}

// Client-side validation (basic)
function validateField(field, value) {
  const v = String(value ?? '').trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9]{9,10}$/;

  switch(field){
    case 'name':
      if (!v) return { isValid:false, message:'จำเป็นต้องกรอกชื่อ' };
      if (v.length < 2) return { isValid:false, message:'อย่างน้อย 2 ตัวอักษร' };
      if (v.length > 100) return { isValid:false, message:'ห้ามเกิน 100 ตัวอักษร' };
      return { isValid:true, message:'' };
    case 'email':
      if (!v) return { isValid:false, message:'จำเป็นต้องกรอกอีเมล' };
      if (!emailRegex.test(v)) return { isValid:false, message:'อีเมลไม่ถูกต้อง' };
      return { isValid:true, message:'' };
    case 'subject':
      if (!v) return { isValid:false, message:'จำเป็นต้องกรอกหัวเรื่อง' };
      if (v.length < 5) return { isValid:false, message:'อย่างน้อย 5 ตัวอักษร' };
      if (v.length > 200) return { isValid:false, message:'ห้ามเกิน 200 ตัวอักษร' };
      return { isValid:true, message:'' };
    case 'message':
      if (!v) return { isValid:false, message:'จำเป็นต้องกรอกข้อความ' };
      if (v.length < 10) return { isValid:false, message:'อย่างน้อย 10 ตัวอักษร' };
      if (v.length > 1000) return { isValid:false, message:'ห้ามเกิน 1000 ตัวอักษร' };
      return { isValid:true, message:'' };
    case 'phone':
      if (!v) return { isValid:true, message:'' };
      if (!phoneRegex.test(v)) return { isValid:false, message:'ตัวเลข 9-10 หลัก' };
      return { isValid:true, message:'' };
    case 'company':
      if (v.length > 100) return { isValid:false, message:'ห้ามเกิน 100 ตัวอักษร' };
      return { isValid:true, message:'' };
    default:
      return { isValid:true, message:'' };
  }
}

function setFieldValidity(field, isValid, message){
  const input = document.getElementById(field);
  const error = document.getElementById(field + 'Error');
  if (!input || !error) return;
  input.classList.toggle('valid', isValid);
  input.classList.toggle('invalid', !isValid);
  error.textContent = isValid ? '' : message;
}

async function submitContactForm() {
  if (isSubmitting) return;
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData.entries());

  // quick client validation
  let ok = true;
  ['name','email','subject','message','phone','company'].forEach(f=>{
    const r = validateField(f, data[f] ?? '');
    if (!r.isValid) ok = false;
    setFieldValidity(f, r.isValid, r.message);
  });
  if (!ok) { showStatusMessage('❌ โปรดตรวจสอบข้อมูลให้ถูกต้อง', 'error'); return; }

  try {
    isSubmitting = true;
    updateSubmitButton('contactSubmit', 'กำลังส่ง...', true);

    const res = await fetch('/api/contact', {
      method:'POST',
      headers:{ 'Content-Type':'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();

    if (result.success) {
      showStatusMessage('✅ ส่งข้อความสำเร็จ! เราจะติดต่อกลับโดยเร็ว', 'success');
      contactForm.reset();
    } else {
      showStatusMessage(`❌ เกิดข้อผิดพลาด: ${result.message}`, 'error');
      if (result.errors) displayValidationErrors(result.errors);
    }
  } catch (e) {
    showStatusMessage('❌ เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
  } finally {
    isSubmitting = false;
    updateSubmitButton('contactSubmit', 'ส่งข้อความ', false);
  }
}

async function submitFeedbackForm() {
  if (isSubmitting) return;

  const formData = new FormData(feedbackForm);
  const data = Object.fromEntries(formData.entries());
  data.rating = parseInt(data.rating);

  try {
    isSubmitting = true;
    updateSubmitButton('feedbackSubmit', 'กำลังส่ง...', true);

    const res = await fetch('/api/feedback', {
      method:'POST',
      headers:{ 'Content-Type':'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();

    if (result.success) {
      showStatusMessage('✅ ขอบคุณสำหรับความคิดเห็น!', 'success');
      feedbackForm.reset();
      ratingValue.textContent = '3';
      document.getElementById('rating').value = 3;
    } else {
      showStatusMessage(`❌ เกิดข้อผิดพลาด: ${result.message}`, 'error');
      if (result.errors) displayValidationErrors(result.errors);
    }
  } catch (e) {
    showStatusMessage('❌ เกิดข้อผิดพลาดในการเชื่อมต่อ', 'error');
  } finally {
    isSubmitting = false;
    updateSubmitButton('feedbackSubmit', 'ส่งความคิดเห็น', false);
  }
}

function showStatusMessage(message, type) {
  const div = document.createElement('div');
  div.className = `status-message ${type}`;
  div.textContent = message;
  statusMessages.appendChild(div);
  setTimeout(()=>div.remove(), 5000);
}
function updateSubmitButton(id, text, disabled){
  const btn = document.getElementById(id);
  btn.textContent = text;
  btn.disabled = disabled;
}
function displayValidationErrors(errors){ errors.forEach(e=>showStatusMessage('🔸 ' + e,'error')); }

// API testing
async function loadContacts(){
  try {
    apiResults.textContent = 'Loading contacts...';
    const res = await fetch('/api/contact');
    const data = await res.json();
    apiResults.textContent = JSON.stringify(data, null, 2);
  } catch(e){
    apiResults.textContent = 'Error loading contacts: ' + e.message;
  }
}
async function loadFeedbackStats(){
  try {
    apiResults.textContent = 'Loading feedback stats...';
    const res = await fetch('/api/feedback/stats');
    const data = await res.json();
    apiResults.textContent = JSON.stringify(data, null, 2);
  } catch(e){
    apiResults.textContent = 'Error loading feedback stats: ' + e.message;
  }
}
async function loadAPIStatus(){
  try {
    apiResults.textContent = 'Loading API status...';
    const res = await fetch('/api/status');
    const data = await res.json();
    apiResults.textContent = JSON.stringify(data, null, 2);
  } catch(e){
    apiResults.textContent = 'Error loading API status: ' + e.message;
  }
}
async function loadAPIDocs(){
  try {
    const res = await fetch('/api/docs');
    const data = await res.json();
    apiResults.textContent = JSON.stringify(data, null, 2);
  } catch(e){
    apiResults.textContent = 'Error loading API docs: ' + e.message;
  }
}
