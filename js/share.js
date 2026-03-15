/* ═══════════════════════════════════════════════════
   Fortune Fries — Social Share Engine
   ═══════════════════════════════════════════════════ */

const ShareEngine = {
  CAMPAIGN_URL: 'https://www.potatocornerthailand.com/fortunefries',

  getShareText() {
    const result = GameEngine.getLastResult();
    if (!result) return 'ลุ้นเมนูเด็ด ผงรสชาติ และส่วนลดเฟร้นฟรายส์กับ Fortune Fries by Potato Corner Thailand!';
    return `Fortune Fries #${result.fortuneNumber}: "${result.fortune.th}" — ${result.menu.name} + ${result.flavor.name} ลด ${result.discount}%! ลองเสี่ยงดวงที่ Potato Corner Fortune Fries`;
  },

  shareResult(platform) {
    const text = this.getShareText();
    const url = this.CAMPAIGN_URL;

    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`, '_blank', 'width=600,height=400');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank', 'width=600,height=400');
        break;
      case 'instagram':
      case 'tiktok':
        this.copyToClipboard(text + '\n' + url);
        break;
      default:
        if (navigator.share) {
          navigator.share({ title: 'Fortune Fries - Potato Corner', text, url }).catch(() => {});
        } else {
          this.copyToClipboard(text);
        }
    }

    this.grantBonus();
  },

  shareForBonus(platform) {
    this.shareResult(platform);
  },

  grantBonus() {
    if (!GameEngine.hasSharedToday()) {
      GameEngine.markShared();
      GameEngine.addBonusPlays(2);
      this.showToast('Share successful — received +2 bonus plays');

      const bonus = document.getElementById('share-bonus');
      if (bonus) {
        bonus.textContent = 'Shared — +2 bonus plays received';
        bonus.style.color = 'var(--green)';
      }
    }
  },

  copyToClipboard(text) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        this.showToast('Copied to clipboard. Paste on your social media.');
      }).catch(() => this.fallbackCopy(text));
    } else {
      this.fallbackCopy(text);
    }
  },

  fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); this.showToast('Copied to clipboard.'); } catch {}
    document.body.removeChild(ta);
  },

  showToast(msg) {
    let t = document.getElementById('toast-msg');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast-msg';
      t.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--text);color:white;padding:12px 24px;border-radius:6px;font-size:0.875rem;font-family:var(--font);z-index:10000;opacity:0;transition:opacity 0.3s;pointer-events:none;max-width:90%;text-align:center;';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = '1';
    setTimeout(() => { t.style.opacity = '0'; }, 3000);
  },
};
