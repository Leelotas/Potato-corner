/* ═══════════════════════════════════════════════════
   Fortune Fries — Game Logic Engine
   Randomization, Probabilities, Limits
   ═══════════════════════════════════════════════════ */

const GameEngine = {
  // ─── Fortune Messages Pool ──────────────────────
  fortunes: [
    { id: '01', th: "ความสุขที่แท้จริงอยู่ใกล้แค่เอื้อม ลองสิ่งใหม่แล้วแบ่งปันความสุข", en: "A surprise flavor is waiting for you today. Try something new and share the joy.", work: 3, luck: 5, energy: 4 },
    { id: '02', th: "วันนี้ดวงดีเรื่องอาหาร ลองรสชาติที่ไม่เคยลอง", en: "Your food luck is strong today. Try a flavor you've never tried.", work: 4, luck: 5, energy: 3 },
    { id: '03', th: "โชคดีมาพร้อมกับความกล้า กล้าลองกล้าได้", en: "Fortune favors the bold. Be brave, be rewarded.", work: 5, luck: 4, energy: 5 },
    { id: '04', th: "แบ่งปันความสุขวันนี้ แล้วความสุขจะกลับมาหาคุณ", en: "Share your joy today and happiness will return to you.", work: 3, luck: 3, energy: 5 },
    { id: '05', th: "ของดีกำลังจะมาถึง อดทนอีกนิด", en: "Good things are coming. Just a little more patience.", work: 4, luck: 4, energy: 3 },
    { id: '06', th: "วันนี้เป็นวันแห่งความโชคดี ทุกอย่างจะเป็นไปอย่างดี", en: "Today is your lucky day. Everything will work out.", work: 5, luck: 5, energy: 5 },
    { id: '07', th: "คนรอบข้างจะนำโชคมาให้ ชวนเพื่อนมาทานด้วยกัน", en: "People around you bring luck. Invite friends to snack together.", work: 3, luck: 4, energy: 5 },
    { id: '08', th: "ความสำเร็จเริ่มต้นจากความกล้า ลองอะไรใหม่วันนี้", en: "Success starts with courage. Try something new today.", work: 5, luck: 3, energy: 4 },
    { id: '09', th: "ดวงดาวบอกว่าวันนี้คุณจะได้ลิ้มรสสิ่งพิเศษ", en: "The stars say you'll taste something special today.", work: 3, luck: 5, energy: 3 },
    { id: '10', th: "โชคลาภจะมาจากทางที่ไม่คาดคิด เปิดใจรับสิ่งใหม่", en: "Fortune will come from unexpected places. Open your heart.", work: 4, luck: 5, energy: 4 },
    { id: '11', th: "วันนี้เหมาะกับการเริ่มต้นใหม่ ลองเมนูใหม่เลย", en: "Today is perfect for new beginnings. Try a new menu.", work: 5, luck: 4, energy: 5 },
    { id: '12', th: "ความสุขซ่อนอยู่ในสิ่งเล็กๆ", en: "Happiness hides in small things.", work: 3, luck: 3, energy: 4 },
    { id: '13', th: "ยิ้มให้กับวันนี้ แล้วโชคดีจะตามมา", en: "Smile today and good luck will follow.", work: 4, luck: 4, energy: 5 },
    { id: '14', th: "คุณจะได้พบเจอเรื่องดีๆ ในวันนี้", en: "You will encounter good things today.", work: 4, luck: 5, energy: 4 },
    { id: '15', th: "พลังงานดีกำลังไหลเข้ามา เติมพลังด้วยของอร่อย", en: "Good energy is flowing in. Recharge with delicious food.", work: 5, luck: 4, energy: 5 },
    { id: '16', th: "วันนี้คุณจะโชคดีเป็นพิเศษ อย่าลืมแชร์ให้เพื่อน", en: "You're extra lucky today. Don't forget to share with friends.", work: 4, luck: 5, energy: 5 },
    { id: '17', th: "ดวงบอกว่ารสชาติใหม่จะเปลี่ยนวันของคุณ", en: "Your fortune says a new flavor will change your day.", work: 3, luck: 4, energy: 4 },
    { id: '18', th: "วันนี้เฟรนช์ฟรายส์จะอร่อยเป็นพิเศษ", en: "Today's fries will taste extra delicious.", work: 4, luck: 5, energy: 5 },
    { id: '19', th: "โชคชะตากำหนดให้คุณได้ทานของอร่อยวันนี้", en: "Destiny has decided: you shall eat something delicious today.", work: 5, luck: 5, energy: 4 },
    { id: '20', th: "สิ่งดีๆ กำลังรอคุณอยู่ เชื่อในโชคของตัวเอง", en: "Good things are waiting for you. Believe in your luck.", work: 4, luck: 5, energy: 4 },
  ],

  // ─── Menu Items (matching official website) ─────
  menus: [
    { name: "เฟรนช์ฟรายส์", nameEn: "French Fries", img: "menu_frenchfries.png", category: "popular" },
    { name: "ไก่ซุปเปอร์ป็อป", nameEn: "Chicken Super Pop", img: "menu_chickenpop.png", category: "popular" },
    { name: "ชิกกี้นักเก็ต", nameEn: "Chicky Nuggets", img: "menu_nuggets.png", category: "popular" },
    { name: "หนังไก่ทอดกรอบ", nameEn: "Crispy Chicken Skin", img: "menu_chickenskin.png", category: "popular" },
  ],

  // ─── Flavor Powders ─────────────────────────────
  flavors: [
    { name: "BBQ", hasDairy: false },
    { name: "Cheese", hasDairy: true },
    { name: "Sour Cream & Onion", hasDairy: true },
    { name: "Truffle", hasDairy: true },
    { name: "Wasabi", hasDairy: false },
    { name: "Seaweed", hasDairy: false },
    { name: "Chili Lime", hasDairy: false },
    { name: "Butter Corn", hasDairy: true },
  ],

  // ─── Discount Probability Distribution ──────────
  discountTiers: [
    { id: 'karma', name: "Karma Tier", range: [0, 0], weight: 15, dailyLimit: null },
    { id: 'lucky', name: "Lucky Bite", range: [10, 25], weight: 55, dailyLimit: null },
    { id: 'flavor', name: "Flavor Boost", range: [30, 45], weight: 20, dailyLimit: null },
    { id: 'mega', name: "Mega Luck", range: [50, 70], weight: 8, dailyLimit: 50 },
    { id: 'golden', name: "Golden Fortune", range: [75, 90], weight: 2, dailyLimit: 5 },
  ],

  // ─── Storage Keys ───────────────────────────────
  KEYS: {
    plays: 'ff_plays_today',
    playsDate: 'ff_plays_date',
    hasShared: 'ff_has_shared',
    bonusPlays: 'ff_bonus_plays',
    userData: 'ff_user_data',
    leaderboard: 'ff_leaderboard',
    discountCounts: 'ff_discount_counts',
    lastResult: 'ff_last_result',
  },

  init() { this.resetDailyIfNeeded(); },

  resetDailyIfNeeded() {
    const today = new Date().toDateString();
    if (localStorage.getItem(this.KEYS.playsDate) !== today) {
      localStorage.setItem(this.KEYS.playsDate, today);
      localStorage.setItem(this.KEYS.plays, '0');
      localStorage.setItem(this.KEYS.bonusPlays, '0');
      localStorage.setItem(this.KEYS.hasShared, 'false');
      localStorage.setItem(this.KEYS.discountCounts, '{}');
    }
  },

  getRemainingPlays() {
    this.resetDailyIfNeeded();
    const played = parseInt(localStorage.getItem(this.KEYS.plays) || '0');
    const bonus = parseInt(localStorage.getItem(this.KEYS.bonusPlays) || '0');
    return Math.max(0, 999 + bonus - played);
  },

  getTotalPlays() {
    return 999 + parseInt(localStorage.getItem(this.KEYS.bonusPlays) || '0');
  },

  usePlay() {
    const played = parseInt(localStorage.getItem(this.KEYS.plays) || '0');
    localStorage.setItem(this.KEYS.plays, String(played + 1));
  },

  resetPlays() {
    localStorage.setItem(this.KEYS.plays, '0');
    localStorage.setItem(this.KEYS.bonusPlays, '0');
    localStorage.setItem(this.KEYS.hasShared, 'false');
    localStorage.setItem(this.KEYS.discountCounts, '{}');
  },

  canPlay() { return this.getRemainingPlays() > 0; },

  addBonusPlays(n) {
    const bonus = parseInt(localStorage.getItem(this.KEYS.bonusPlays) || '0');
    localStorage.setItem(this.KEYS.bonusPlays, String(bonus + n));
  },

  hasSharedToday() { return localStorage.getItem(this.KEYS.hasShared) === 'true'; },
  markShared() { localStorage.setItem(this.KEYS.hasShared, 'true'); },

  randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; },

  weightedRandom(items, key) {
    const total = items.reduce((s, i) => s + i[key], 0);
    let r = Math.random() * total;
    for (const item of items) { r -= item[key]; if (r <= 0) return item; }
    return items[items.length - 1];
  },

  getRandomDiscount() {
    let counts = {};
    try { counts = JSON.parse(localStorage.getItem(this.KEYS.discountCounts) || '{}'); } catch { counts = {}; }
    const available = this.discountTiers.filter(t => !t.dailyLimit || (counts[`${t.range[0]}-${t.range[1]}`] || 0) < t.dailyLimit);
    const tier = this.weightedRandom(available.length > 0 ? available : [this.discountTiers[1]], 'weight');
    let discount = tier.range[0] === 0 && tier.range[1] === 0 ? 0 : Math.round(this.randomInt(tier.range[0], tier.range[1]) / 5) * 5;
    const key = `${tier.range[0]}-${tier.range[1]}`;
    counts[key] = (counts[key] || 0) + 1;
    localStorage.setItem(this.KEYS.discountCounts, JSON.stringify(counts));
    return { discount, tier };
  },

  generateResult() {
    const fortuneNum = this.randomInt(1, 20);
    const fortune = this.fortunes[this.randomInt(0, this.fortunes.length - 1)];
    const menu = this.menus[this.randomInt(0, this.menus.length - 1)];
    const flavor = this.flavors[this.randomInt(0, this.flavors.length - 1)];
    const { discount, tier } = this.getRandomDiscount();
    const result = { fortuneNumber: fortuneNum, fortune, menu, flavor, discount, discountTier: tier, timestamp: Date.now(), id: `FF-${Date.now()}-${this.randomInt(1000,9999)}` };
    localStorage.setItem(this.KEYS.lastResult, JSON.stringify(result));
    if (discount >= 30) this.addToLeaderboard(result);
    return result;
  },

  addToLeaderboard(result) {
    let lb = this.getLeaderboard();
    const ud = this.getUserData();
    lb.push({ phone: ud?.phone ? this.maskPhone(ud.phone) : 'Player', discount: result.discount, time: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }), timestamp: Date.now() });
    lb.sort((a, b) => b.discount - a.discount);
    lb = lb.slice(0, 10);
    localStorage.setItem(this.KEYS.leaderboard, JSON.stringify(lb));
  },

  getLeaderboard() {
    try { const lb = JSON.parse(localStorage.getItem(this.KEYS.leaderboard) || '[]'); return Array.isArray(lb) ? lb : []; } catch { return []; }
  },

  maskPhone(p) { return p && p.length >= 4 ? p.substring(0,3) + '-XXX-' + p.substring(p.length-2) : 'XXX-XXXX'; },
  saveUserData(d) { localStorage.setItem(this.KEYS.userData, JSON.stringify(d)); },
  getUserData() { try { return JSON.parse(localStorage.getItem(this.KEYS.userData)); } catch { return null; } },
  getLastResult() { try { return JSON.parse(localStorage.getItem(this.KEYS.lastResult)); } catch { return null; } },
  generateQRData(r) { return `FORTUNEFRIES|${r.id}|${r.discount}%|${r.menu.name}|${r.flavor.name}`; },
};

GameEngine.init();
