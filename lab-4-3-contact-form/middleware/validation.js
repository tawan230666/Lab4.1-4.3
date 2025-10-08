// Contact form validation
const validateContact = (req, res, next) => {
  const { name, email, subject, message, phone, company } = req.body;
  const errors = [];

  // name
  if (typeof name !== 'string' || !name?.trim()) {
    errors.push('ชื่อ (name) จำเป็นต้องกรอก');
  } else if (name.trim().length < 2) {
    errors.push('ชื่อ (name) ต้องมีอย่างน้อย 2 ตัวอักษร');
  } else if (name.trim().length > 100) {
    errors.push('ชื่อ (name) ห้ามเกิน 100 ตัวอักษร');
  }

  // email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (typeof email !== 'string' || !email?.trim()) {
    errors.push('อีเมล (email) จำเป็นต้องกรอก');
  } else if (!emailRegex.test(email.trim())) {
    errors.push('รูปแบบอีเมลไม่ถูกต้อง');
  }

  // subject
  if (typeof subject !== 'string' || !subject?.trim()) {
    errors.push('หัวเรื่อง (subject) จำเป็นต้องกรอก');
  } else if (subject.trim().length < 5) {
    errors.push('หัวเรื่องต้องอย่างน้อย 5 ตัวอักษร');
  } else if (subject.trim().length > 200) {
    errors.push('หัวเรื่องห้ามเกิน 200 ตัวอักษร');
  }

  // message
  if (typeof message !== 'string' || !message?.trim()) {
    errors.push('ข้อความ (message) จำเป็นต้องกรอก');
  } else if (message.trim().length < 10) {
    errors.push('ข้อความต้องอย่างน้อย 10 ตัวอักษร');
  } else if (message.trim().length > 1000) {
    errors.push('ข้อความห้ามเกิน 1000 ตัวอักษร');
  }

  // phone (optional)
  const phoneRegex = /^[0-9]{9,10}$/;
  if (phone !== undefined && phone !== null && String(phone).trim() !== '') {
    if (!phoneRegex.test(String(phone).trim())) {
      errors.push('เบอร์โทรศัพท์ต้องเป็นตัวเลข 9-10 หลัก');
    }
  }

  // company (optional)
  if (company !== undefined && company !== null) {
    if (String(company).trim().length > 100) {
      errors.push('บริษัท/องค์กร ห้ามเกิน 100 ตัวอักษร');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  // sanitize
  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  req.body.subject = subject.trim();
  req.body.message = message.trim();
  if (phone) req.body.phone = String(phone).trim();
  if (company) req.body.company = String(company).trim();

  next();
};

// Feedback validation
const validateFeedback = (req, res, next) => {
  const { rating, comment, email } = req.body;
  const errors = [];

  // rating 1-5
  const r = Number(rating);
  if (Number.isNaN(r)) {
    errors.push('คะแนน (rating) ต้องเป็นตัวเลข');
  } else if (r < 1 || r > 5) {
    errors.push('คะแนน (rating) ต้องอยู่ระหว่าง 1-5');
  }

  // comment
  if (typeof comment !== 'string' || !comment?.trim()) {
    errors.push('ความคิดเห็น (comment) จำเป็นต้องกรอก');
  } else if (comment.trim().length < 5) {
    errors.push('ความคิดเห็นต้องอย่างน้อย 5 ตัวอักษร');
  } else if (comment.trim().length > 500) {
    errors.push('ความคิดเห็นห้ามเกิน 500 ตัวอักษร');
  }

  // email (optional)
  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(email).trim())) {
      errors.push('อีเมล (feedback) รูปแบบไม่ถูกต้อง');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  req.body.comment = comment.trim();
  if (email) req.body.email = String(email).trim().toLowerCase();

  next();
};

module.exports = { validateContact, validateFeedback };
