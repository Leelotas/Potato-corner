/* ═══════════════════════════════════════════════════
   Fortune Fries — Main App Controller
   Screen Navigation, Event Binding, State Management
   ═══════════════════════════════════════════════════ */

let currentScreen = null;
let currentResult = null;
let selectedSize = 'regular';
let selectedGender = null;

// ─── Screen Navigation ───────────────────────────
function showScreen(id) {
  const popup = document.getElementById('popup-overlay');
  if (popup && id !== 'popup') popup.style.display = 'none';

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
    currentScreen = id;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (id === 'screen-shake') updatePlaysCounter();
    if (id === 'screen-leaderboard') populateLeaderboard();
  }
}

function dismissPopup() {
  const popup = document.getElementById('popup-overlay');
  if (popup) {
    popup.style.opacity = '0';
    popup.style.transition = 'opacity 0.3s';
    setTimeout(() => { popup.style.display = 'none'; popup.style.opacity = '1'; }, 300);
  }
}

// ─── Navbar Toggle ────────────────────────────────
function toggleNav() {
  const menu = document.getElementById('nav-menu');
  if (menu) menu.classList.toggle('open');
}

// ─── Gender Selection ─────────────────────────────
function selectGender(el) {
  document.querySelectorAll('.gender-option').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  selectedGender = el.dataset.value;
}

// ─── Form Submission ──────────────────────────────
function submitForm() {
  const phone = document.getElementById('input-phone').value.trim().replace(/\D/g, '');
  const age = document.getElementById('input-age').value;

  if (phone.length < 9) return shakeElement(document.getElementById('input-phone'));
  if (!selectedGender) return shakeElement(document.getElementById('gender-group'));
  if (!age) return shakeElement(document.getElementById('input-age'));

  GameEngine.saveUserData({ phone, gender: selectedGender, age });
  showScreen('screen-shake');
}

function shakeElement(el) {
  if (!el) return;
  el.style.animation = 'none';
  void el.offsetHeight;
  el.style.animation = 'shake 0.3s ease-in-out';
  el.style.borderColor = '#E53935';
  setTimeout(() => { el.style.animation = ''; el.style.borderColor = ''; }, 600);
}

// ─── Update Plays Counter ─────────────────────────
function updatePlaysCounter() {
  const remaining = GameEngine.getRemainingPlays();
  const total = GameEngine.getTotalPlays();
  const countEl = document.getElementById('plays-remaining');
  const playsEl = document.getElementById('shake-plays');

  if (countEl) countEl.textContent = remaining;
  if (playsEl) playsEl.querySelector('span:last-child').textContent = `/ ${total}`;

  const btn = document.getElementById('btn-shake');
  if (btn) {
    btn.disabled = remaining <= 0;
    btn.textContent = remaining <= 0 ? 'No Plays Left' : 'Shake';
    btn.style.opacity = remaining <= 0 ? '0.5' : '1';
  }
}

// ─── Start Shake Game ─────────────────────────────
function startShake() {
  if (!GameEngine.canPlay()) {
    document.getElementById('limit-overlay').classList.add('show');
    return;
  }

  const btn = document.getElementById('btn-shake');
  if (btn) btn.disabled = true;

  // Add slot machine rolling effect text
  const hintText = document.querySelector('.shake-hint');
  const orgHint = hintText ? hintText.textContent : 'กำลังสุ่ม...';
  let slotInterval;
  
  if (hintText) {
    slotInterval = setInterval(() => {
      const r_menu = GameEngine.menus[Math.floor(Math.random() * GameEngine.menus.length)].name;
      const r_flav = GameEngine.flavors[Math.floor(Math.random() * GameEngine.flavors.length)].name;
      const r_disc = Math.floor(Math.random() * 9 + 1) * 10;
      hintText.innerHTML = `<span style="color:var(--yellow); font-weight:bold;">${r_menu} - ${r_flav} - ${r_disc}%</span>`;
    }, 100);
  }

  Animations.startCupShake(1500, () => {
    if (slotInterval) clearInterval(slotInterval);
    if (hintText) hintText.textContent = orgHint;

    GameEngine.usePlay();
    currentResult = GameEngine.generateResult();
    Animations.revealFortuneStick(currentResult.fortuneNumber);

    setTimeout(() => {
      displayFortuneResult(currentResult);
      showScreen('screen-result');
      Animations.fireConfetti();
    }, 1200);
  });
}

// ─── Display Fortune Result ───────────────────────
function displayFortuneResult(result) {
  const fBadge = document.getElementById('fortune-id-badge');
  if (fBadge) fBadge.textContent = 'ใบที่ ' + (result.fortune.id || result.fortuneNumber);
  
  document.getElementById('fortune-text').textContent = result.fortune.th;
  document.getElementById('result-menu').textContent = result.menu.name;
  
  const flavEl = document.getElementById('result-flavor');
  if (flavEl) flavEl.textContent = result.flavor.name;

  const dairyTag = document.getElementById('dairy-tag');
  if (dairyTag) dairyTag.classList.toggle('hidden', !result.flavor.hasDairy);

  // Update Stats
  const setStat = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.style.width = ((val / 5) * 100) + '%';
  };
  setStat('stat-work', result.fortune.work || Math.floor(Math.random()*3)+3);
  setStat('stat-luck', result.fortune.luck || Math.floor(Math.random()*3)+3);
  setStat('stat-energy', result.fortune.energy || Math.floor(Math.random()*3)+3);

  // Update Discount & Rarity
  const discEl = document.getElementById('result-discount');
  const rarityName = document.getElementById('rarity-name');
  const rIndicator = document.getElementById('rarity-indicator');
  const rSegments = document.querySelectorAll('.r-segment');

  if (result.discount > 0) {
    discEl.textContent = result.discount + '%';
  } else {
    discEl.textContent = '0%';
  }

  // Determine rarity index
  let rIndex = 0; // 0=Karma, 1=Lucky, 2=Flavor, 3=Mega, 4=Golden
  if (result.discount === 0) rIndex = 0;
  else if (result.discount <= 25) rIndex = 1;
  else if (result.discount <= 45) rIndex = 2;
  else if (result.discount <= 70) rIndex = 3;
  else rIndex = 4;

  const tiers = ['Karma Tier', 'Lucky Bite', 'Flavor Boost', 'Mega Luck', 'Golden Fortune'];
  if (rarityName) rarityName.textContent = tiers[rIndex];
  
  // Highlight segments and move indicator
  rSegments.forEach((seg, i) => {
    seg.classList.toggle('active', i <= rIndex);
  });
  if (rIndicator) {
    rIndicator.style.left = (rIndex * 20 + 10) + '%';
  }

  // Update menu page
  document.getElementById('custom-menu-name').textContent = result.menu.name;
  document.getElementById('custom-flavor-name').textContent = result.flavor.name;
  const menuImg = document.getElementById('custom-menu-img');
  if (menuImg) menuImg.src = 'https://www.potatocornerthailand.com/images/' + result.menu.img;

  // Share bonus
  const bonus = document.getElementById('share-bonus');
  if (GameEngine.hasSharedToday() && bonus) {
    bonus.textContent = 'Shared — +2 bonus plays received';
    bonus.style.color = 'var(--green)';
  }
}

// ─── Play Again ───────────────────────────────────
function playAgain() {
  if (!GameEngine.canPlay()) {
    document.getElementById('limit-overlay').classList.add('show');
    return;
  }
  showScreen('screen-shake');
}

// ─── Reset Plays (รีเซ็ตจำนวนเขย่า) ─────────────
function resetPlays() {
  GameEngine.resetPlays();
  updatePlaysCounter();
  closeLimitOverlay();
}

// ─── Select Size ──────────────────────────────────
function selectSize(el) {
  document.querySelectorAll('.size-card').forEach(c => {
    c.classList.remove('active');
    c.style.border = '1px solid var(--border)';
    c.style.background = 'transparent';
    c.querySelector('.size-card-name').style.color = 'var(--text)';
  });
  
  el.classList.add('active');
  el.style.border = '2px solid var(--green)';
  el.style.background = 'var(--green-light)';
  el.querySelector('.size-card-name').style.color = 'var(--green-dark)';
  
  selectedSize = el.dataset.size;

  const promo = document.getElementById('mega-promo');
  const isPromo = selectedSize === 'mega';
  if (promo) {
    promo.style.display = isPromo ? 'block' : 'none';
  }
}

// ─── Confirm Order ────────────────────────────────
function confirmOrder() {
  if (!currentResult) return;

  const codeStr = 'FW' + Math.floor(Math.random()*90 + 10) + 'X-' + Math.floor(Math.random()*9000 + 1000) + 'K';
  const rcpCode = document.getElementById('rcp-code');
  if (rcpCode) rcpCode.textContent = codeStr;

  const rcpMenuStr = selectedSize.charAt(0).toUpperCase() + selectedSize.slice(1) + ' ' + currentResult.menu.name + ' (' + currentResult.flavor.name + ')';
  const rMenu = document.getElementById('rcp-menu-full');
  if (rMenu) rMenu.textContent = rcpMenuStr;

  const rDisc = document.getElementById('rcp-discount');
  if (rDisc) rDisc.textContent = currentResult.discount + '% OFF';

  const bNum = document.getElementById('rcp-barcode-num');
  if (bNum) bNum.textContent = '2026' + Math.floor(Math.random()*90000000 + 10000000);

  showScreen('screen-ticket');
  setTimeout(() => Animations.fireConfetti(), 400);
}

// ─── Leaderboard ──────────────────────────────────
function populateLeaderboard() {
  const table = document.getElementById('lb-table');
  if (!table) return;

  let lb = GameEngine.getLeaderboard();
  if (lb.length === 0) {
    lb = [
      { phone: '09X-XXX-X12', discount: 90, time: '09:15' },
      { phone: '08X-XXX-X45', discount: 75, time: '10:30' },
      { phone: '06X-XXX-X78', discount: 70, time: '11:45' },
      { phone: '09X-XXX-X34', discount: 65, time: '13:00' },
      { phone: '08X-XXX-X56', discount: 50, time: '14:22' },
      { phone: '09X-XXX-X12', discount: 45, time: '08:45' },
      { phone: '08X-XXX-X45', discount: 40, time: '12:10' },
      { phone: '06X-XXX-X78', discount: 35, time: '15:30' },
      { phone: '09X-XXX-X34', discount: 30, time: '09:50' },
      { phone: '08X-XXX-X56', discount: 25, time: '11:15' },
    ];
  }

  table.innerHTML = lb.map((entry, i) => `
    <div class="lb-row">
      <div class="lb-rank">${i + 1}</div>
      <div class="lb-info">
        <div class="lb-name">${entry.phone || 'Player'}</div>
        <div class="lb-time">${entry.time || 'Today'}</div>
      </div>
      <div class="lb-discount">${entry.discount}%</div>
    </div>
  `).join('');
}

// ─── Close Limit Overlay ──────────────────────────
function closeLimitOverlay() {
  document.getElementById('limit-overlay').classList.remove('show');
}

// ─── Social Share Functions ───────────────────────
function shareResult(platform) { ShareEngine.shareResult(platform); }
function shareForBonus(platform) { ShareEngine.shareForBonus(platform); }

// ─── Phone Formatter ──────────────────────────────
function formatPhone(input) {
  let v = input.value.replace(/\D/g, '');
  if (v.length > 3 && v.length <= 6) v = v.slice(0,3) + '-' + v.slice(3);
  else if (v.length > 6) v = v.slice(0,3) + '-' + v.slice(3,6) + '-' + v.slice(6,10);
  input.value = v;
}

// ─── Init ─────────────────────────────────────────
function initApp() {
  const phone = document.getElementById('input-phone');
  if (phone) phone.addEventListener('input', function(){ formatPhone(this); });

  Animations.setupDeviceMotion(() => {
    if (currentScreen === 'screen-shake' && GameEngine.canPlay()) startShake();
  });

  const popup = document.getElementById('popup-overlay');
  if (popup) popup.style.display = 'flex';
}

document.addEventListener('DOMContentLoaded', initApp);
