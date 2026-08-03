// ⚠️ MASUKKAN LINK APPS SCRIPT /exec KAMU DI SINI:
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyITS8EbtNgGWFp1981vr8jS0DrKb0gUKkVqXiD8KWkxFxJXN1o4y-Rx5E6faMWamZfLg/exec";

/* --- 1. SISTEM MUSIK LOKAL & BLING-BLING BACKGROUND --- */
const bgMusic = document.getElementById('bgMusic');
const bgCanvas = document.getElementById('bgCanvas');
const ctxBg = bgCanvas.getContext('2d');

let isFireworksMode = false;
let bgParticles = [];

function resizeBgCanvas() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeBgCanvas);
resizeBgCanvas();

for (let i = 0; i < 60; i++) {
  bgParticles.push({
    x: Math.random() * bgCanvas.width,
    y: Math.random() * bgCanvas.height,
    size: Math.random() * 3 + 1,
    alpha: Math.random(),
    speed: Math.random() * 0.02 + 0.005
  });
}

function animateBg() {
  if (!isFireworksMode) {
    ctxBg.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    bgParticles.forEach(p => {
      p.alpha += p.speed;
      if (p.alpha > 1 || p.alpha < 0) p.speed = -p.speed;
      ctxBg.fillStyle = `rgba(255, 182, 193, ${Math.abs(p.alpha)})`;
      ctxBg.beginPath();
      ctxBg.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctxBg.fill();
    });
  } else {
    ctxBg.fillStyle = 'rgba(13, 2, 26, 0.2)';
    ctxBg.fillRect(0, 0, bgCanvas.width, bgCanvas.height);
    if (Math.random() < 0.08) createFirework();
    updateFireworks();
  }
  requestAnimationFrame(animateBg);
}
animateBg();

/* --- 2. SUBMIT NAMA & AUTO SCROLL --- */
let userName = "";

function submitNameAndScroll() {
  const input = document.getElementById('initialName');
  if (!input.value.trim()) {
    alert("Silakan isi nama kamu terlebih dahulu ya!");
    return;
  }
  userName = input.value.trim();

  if (bgMusic) {
    bgMusic.play().catch((err) => console.log("Audio terhalang autoplay browser"));
  }

  scrollToSection('sectionStory');
  if (typeIndex === 0) typeStory();
}

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

/* --- 3. AUTOTEXT STORY & SLIDER 8 FOTO --- */
const storyText = `Rebecca’s world is a canvas painted in soft hues and natural light. She finds beauty in simple things: the warmth of the afternoon sun filtering through the leaves, the crisp laughter of a friend, and the gentle touch of an animal’s fur. Her presence radiates peace, as if she carries a touch of magic wherever she goes. One afternoon, as the sun began to set on the western horizon, Rebecca sat by the edge of a tranquil pond. She held an old book, yet her thoughts wandered freely. A butterfly alighted on her shoulder, as if wishing to share the secrets of the universe. Rebecca smiled, feeling an indescribable connection to the world around her. "Beauty is what you carry in your heart," she whispered softly—more to herself than to anyone else.`;

let typeIndex = 0;
function typeStory() {
  if (typeIndex < storyText.length) {
    document.getElementById("typingText").textContent += storyText.charAt(typeIndex);
    typeIndex++;
    setTimeout(typeStory, 35);
  }
}

let currentSlide = 0;
const sliderWrapper = document.getElementById('sliderWrapper');
setInterval(() => {
  currentSlide = (currentSlide + 1) % 8;
  sliderWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
}, 3000);

/* --- 4. RATING BINTANG & SIMPAN KE GOOGLE SHEETS --- */
let currentRating = 0;
function setRating(rating) {
  currentRating = rating;
  const stars = document.querySelectorAll('.star');
  stars.forEach((s, idx) => {
    s.classList.toggle('active', idx < rating);
  });
}

function submitImpression() {
  const text = document.getElementById('impressionText').value.trim();
  if (!text) {
    alert("Tuliskan pesan first impression kamu terlebih dahulu ya!");
    return;
  }
  if (currentRating === 0) {
    alert("Pilih rating bintang 1-5 terlebih dahulu!");
    return;
  }

  const payload = {
    name: userName || "Anonim",
    rating: currentRating,
    message: text
  };

  fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  })
  .then(() => {
    document.getElementById('impressionText').value = "";
    setRating(0);
    openFinalOverlay();
  })
  .catch(err => {
    alert("Gagal mengirim data. Coba lagi ya!");
    console.error(err);
  });
}

/* --- 5. OVERLAY FINAL & TARIK DATA ONLINE --- */
function openFinalOverlay() {
  document.getElementById('finalOverlay').style.display = 'block';
  isFireworksMode = true;
  
  startCustomHeartCanvas();
  fetchHistoryFromOnline();
}

function closeFinalOverlay() {
  document.getElementById('finalOverlay').style.display = 'none';
  isFireworksMode = false;
  stopFloatingMessages();
}

/* --- 6. ANIMASI HEART CANVAS --- */
function startCustomHeartCanvas() {
  const canvas = document.getElementById("heartCanvas");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;

  let heartPoints = [];
  let currentLine = 0;

  for (let t = 0; t <= Math.PI * 2; t += 0.015) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t)
    );

    heartPoints.push({
      x: centerX + x * 12,
      y: centerY + y * 12
    });
  }

  function drawHeart() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < currentLine; i++) {
      const p = heartPoints[i];

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(p.x, p.y);

      ctx.strokeStyle = `hsl(${340 + (i / heartPoints.length) * 55}, 100%, 50%)`;
      ctx.lineWidth = 1.3;

      ctx.shadowColor = "#ff4f8b";
      ctx.shadowBlur = 10;

      ctx.stroke();
    }

    if (currentLine < heartPoints.length) {
      currentLine += 2;
      requestAnimationFrame(drawHeart);
    }
  }

  drawHeart();
}

/* --- 7. BACA HISTORY DARI DATABASE ONLINE --- */
let onlineHistory = [];

function fetchHistoryFromOnline() {
  const tbody = document.getElementById('historyTableBody');
  if (tbody) {
    tbody.innerHTML = `<tr><td colspan="3" style="text-align:center; padding:15px;">Mengambil data... ⏳</td></tr>`;
  }

  fetch(GOOGLE_SCRIPT_URL, {
    method: "GET",
    redirect: "follow"
  })
    .then(res => {
      if (!res.ok) throw new Error("Network response error");
      return res.json();
    })
    .then(data => {
      onlineHistory = data;
      renderHistoryTable(data);
      startFloatingMessages(data);
    })
    .catch(err => {
      console.error("Error:", err);
      if (tbody) {
        tbody.innerHTML = `<tr><td colspan="3" style="text-align:center; color:#ff6b6b; padding:15px;">Gagal memuat history. Coba refresh halaman ya!</td></tr>`;
      }
    });
}

function renderHistoryTable(data) {
  const tbody = document.getElementById('historyTableBody');
  if (!data || data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;">Belum ada pesan tersimpan.</td></tr>`;
    return;
  }
  tbody.innerHTML = data.map(item => `
    <tr>
      <td><strong>${item.name}</strong></td>
      <td style="color:#ffca28;">${'★'.repeat(item.rating)}</td>
      <td>"${item.message}"</td>
    </tr>
  `).join('');
}

let floatInterval;
function startFloatingMessages(data) {
  stopFloatingMessages();
  const container = document.getElementById('floatingContainer');
  if (!data || data.length === 0) return;

  floatInterval = setInterval(() => {
    const item = data[Math.floor(Math.random() * data.length)];
    const el = document.createElement('div');
    el.className = 'floating-msg';
    el.innerHTML = `<strong>${item.name}</strong>: "${item.message}" (${'★'.repeat(item.rating)})`;
    el.style.left = Math.random() * 70 + 10 + '%';
    container.appendChild(el);

    setTimeout(() => el.remove(), 8000);
  }, 2500);
}

function stopFloatingMessages() {
  clearInterval(floatInterval);
  document.getElementById('floatingContainer').innerHTML = '';
}

function openHistoryModal() {
  document.getElementById('finalOverlay').style.display = 'block';
  fetchHistoryFromOnline();
}

/* --- 8. LOGIKA KEMBANG API --- */
let fwParticles = [];
function createFirework() {
  const x = Math.random() * bgCanvas.width;
  const y = Math.random() * (bgCanvas.height * 0.5);
  const color = `hsl(${Math.random() * 360}, 100%, 60%)`;
  for (let i = 0; i < 30; i++) {
    fwParticles.push({
      x: x, y: y, color: color,
      radius: Math.random() * 3 + 1,
      vx: (Math.random() - 0.5) * 6,
      vy: (Math.random() - 0.5) * 6,
      alpha: 1
    });
  }
}

function updateFireworks() {
  fwParticles.forEach((p, idx) => {
    p.x += p.vx;
    p.y += p.vy;
    p.alpha -= 0.015;
    if (p.alpha <= 0) fwParticles.splice(idx, 1);
    else {
      ctxBg.save();
      ctxBg.globalAlpha = p.alpha;
      ctxBg.fillStyle = p.color;
      ctxBg.beginPath();
      ctxBg.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctxBg.fill();
      ctxBg.restore();
    }
  });
}
