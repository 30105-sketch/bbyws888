// ===== Navbar + Footer (ใช้ร่วมกันทุกหน้า แก้ที่นี่ที่เดียว) =====
const pages = [
  ['index.html', 'หน้าแรก'], ['about.html', 'ประวัติ'], ['projects.html', 'ผลงาน'],
  ['activities.html', 'กิจกรรม'], ['contact.html', 'ติดต่อ']
];
const current = document.body.dataset.page;
const links = pages.map(([href, label]) => {
  const active = href === current
    ? 'bg-purple-300 text-white'
    : 'text-purple-800 hover:bg-pink-100';
  return '<a href="' + href + '" class="px-4 py-2 rounded-full transition ' + active + '">' + label + '</a>';
}).join('');

document.getElementById('nav').innerHTML =
  '<header class="sticky top-0 z-40 bg-white/85 backdrop-blur shadow-sm">' +
  '<div class="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">' +
  '<a href="index.html" class="font-semibold text-purple-900">กนกนิภา ลาพัง</a>' +
  '<nav class="hidden md:flex gap-1">' + links + '</nav>' +
  '<button id="menu-btn" class="md:hidden text-2xl text-purple-800" aria-label="เมนู">☰</button></div>' +
  '<nav id="menu" class="hidden md:hidden px-5 pb-3 flex flex-col gap-1">' + links + '</nav></header>';
document.getElementById('menu-btn').onclick = () =>
  document.getElementById('menu').classList.toggle('hidden');

document.getElementById('footer').innerHTML =
  '<footer class="bg-purple-100 text-purple-800 text-center text-sm py-8 mt-10">' +
  '<p>Portfolio ของ กนกนิภา ลาพัง · โรงเรียนเตรียมอุดมศึกษาพัฒนาการรัชดา</p>' +
  '<p class="mt-1">© 2026 สงวนลิขสิทธิ์</p></footer>';

// ===== รูปที่โหลดไม่ได้ ให้แสดงพื้นหลังสีพาสเทลแทน =====
document.addEventListener('error', function (e) {
  if (e.target.tagName === 'IMG') {
    e.target.onerror = null;
    e.target.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#f3e8ff"/><text x="50%" y="50%" fill="#c084fc" font-size="32" text-anchor="middle">รูปภาพ</text></svg>');
  }
}, true);

// ===== หน้าผลงาน: ปุ่มกรอง + Modal =====
const btns = document.querySelectorAll('.filter-btn');
btns.forEach(b => b.addEventListener('click', () => {
  btns.forEach(x => x.className = 'filter-btn px-5 py-2 rounded-full bg-white text-purple-800');
  b.className = 'filter-btn px-5 py-2 rounded-full bg-purple-300 text-white';
  document.querySelectorAll('.card').forEach(c => {
    c.style.display = (b.dataset.f === 'all' || c.dataset.cat === b.dataset.f) ? '' : 'none';
  });
}));

const modal = document.getElementById('modal');
if (modal) {
  document.querySelectorAll('.card .open').forEach(btn => btn.addEventListener('click', () => {
    const c = btn.closest('.card');
    document.getElementById('modal-img').src = c.dataset.img;
    document.getElementById('modal-title').textContent = c.dataset.title;
    document.getElementById('modal-desc').textContent = c.dataset.desc;
    modal.classList.remove('hidden');
  }));
  const close = () => modal.classList.add('hidden');
  document.getElementById('modal-close').onclick = close;
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

// ===== หน้ากิจกรรม: Lightbox =====
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  document.querySelectorAll('.lb').forEach(img => img.addEventListener('click', () => {
    document.getElementById('lightbox-img').src = img.dataset.full || img.src;
    lightbox.classList.remove('hidden');
  }));
  lightbox.onclick = () => lightbox.classList.add('hidden');
  document.addEventListener('keydown', e => { if (e.key === 'Escape') lightbox.classList.add('hidden'); });
}

// ===== หน้าติดต่อ: ฟอร์ม (ตัวอย่าง ยังไม่ส่งข้อมูลจริง) =====
const form = document.getElementById('contact-form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('sent').classList.remove('hidden');
  form.reset();
});
