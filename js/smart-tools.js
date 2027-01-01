/* ==========================================================================
   HealthCalc.in — Universal Smart Tools Enhancer (js/smart-tools.js)
   Features: 6-Country Sync, Local Progress History, WhatsApp Share,
             Country-Based Diet & Affiliate Cards, and Floating AI Router
   ========================================================================== */

(function () {
  'use strict';

  /* ============================================================
     1. REGION CONFIGURATION (6 Countries)
     ============================================================ */
  var HC_REGIONS = {
    IN: {
      name: 'India',
      standard: 'ICMR / API (Indian Clinical Cutoffs)',
      units: 'kg / cm / mg/dL',
      meals: [
        'Breakfast: 2 Moong Dal Chilla + Mint Chutney + 1 cup Curd',
        'Lunch: 2 Multigrain Roti + 1 bowl Dal + Sabzi + Salad',
        'Dinner: Grilled Paneer / Chicken Tikka + Stir-fried Veggies'
      ],
      offer: {
        title: '🇮🇳 Recommended for India: Digital Body Scale & BP Monitor',
        desc: 'Track weight, body fat % & heart metrics accurately at home.',
        btn: 'Check on Amazon.in →',
        url: 'https://amazon.in'
      }
    },
    US: {
      name: 'United States',
      standard: 'CDC / ACC-AHA (US Clinical Standards)',
      units: 'lbs / ft-in / mg/dL',
      meals: [
        'Breakfast: Rolled Oats + Greek Yogurt / Whey + Berries',
        'Lunch: Grilled Chicken Breast + Quinoa + Steamed Broccoli',
        'Dinner: Baked Salmon + Sweet Potato + Mixed Greens'
      ],
      offer: {
        title: '🇺🇸 Recommended (US): Smart Body Scale & Custom Keto Plan',
        desc: 'Syncs with Apple Health/Google Fit + personalized macro meal plans.',
        btn: 'View on Amazon.com →',
        url: 'https://amazon.com'
      }
    },
    UK: {
      name: 'United Kingdom',
      standard: 'NHS / NICE Clinical Guidelines',
      units: 'kg / cm / mmol/L',
      meals: [
        'Breakfast: Porridge Oats + Semi-skimmed Milk + Banana',
        'Lunch: Wholemeal Tuna/Chicken Salad Wrap + Apple',
        'Dinner: Grilled Cod/Chicken + New Potatoes + Peas'
      ],
      offer: {
        title: '🇬🇧 Recommended (UK): Smart Scale & Custom Diet Guide',
        desc: 'Monitor weight, visceral fat & personalized daily macros.',
        btn: 'Explore Now →',
        url: 'https://YOUR_CLICKBANK_OR_DIGISTORE_HOPLINK'
      }
    },
    CA: {
      name: 'Canada',
      standard: 'Health Canada / CCS Guidelines',
      units: 'kg / cm / mmol/L',
      meals: [
        'Breakfast: Greek Yogurt Parfait + Hemp Hearts + Blueberries',
        'Lunch: Lentil & Vegetable Soup + Whole Grain Toast',
        'Dinner: Grilled Salmon / Tofu Bowl + Brown Rice'
      ],
      offer: {
        title: '🇨🇦 Recommended (Canada): Smart Scale & Custom Diet Guide',
        desc: 'Monitor weight, visceral fat & personalized daily macros.',
        btn: 'Explore Now →',
        url: 'https://YOUR_CLICKBANK_OR_DIGISTORE_HOPLINK'
      }
    },
    AU: {
      name: 'Australia',
      standard: 'CSANZ / ESSA Australian Standards',
      units: 'kg / cm / mmol/L',
      meals: [
        'Breakfast: Poached Eggs on Sourdough + Avocado + Spinach',
        'Lunch: Grilled Barramundi/Chicken Salad + Chickpeas',
        'Dinner: Lean Beef/Tempeh Stir-fry + Brown Rice'
      ],
      offer: {
        title: '🇦🇺 Recommended (Australia): Smart Scale & Custom Diet Guide',
        desc: 'Monitor weight, FFMI & personalized daily macros.',
        btn: 'Explore Now →',
        url: 'https://YOUR_CLICKBANK_OR_DIGISTORE_HOPLINK'
      }
    },
    GLOBAL: {
      name: 'Global / International',
      standard: 'WHO International Standards',
      units: 'kg / cm / Metric',
      meals: [
        'Breakfast: High-Protein Eggs / Oats + Fruit',
        'Lunch: Lean Protein + Whole Grains + Leafy Vegetables',
        'Dinner: Balanced Light Protein + Fiber-Rich Veggies'
      ],
      offer: {
        title: '🌐 Global Health Resource: Custom Diet & Fitness Blueprint',
        desc: 'Tailored calorie & macro plan matched to your calculator result.',
        btn: 'View Digital Program →',
        url: 'https://YOUR_CLICKBANK_OR_DIGISTORE_HOPLINK'
      }
    }
  };

  /* ============================================================
     2. NEXT TOOL JOURNEY (Internal Linking)
     ============================================================ */
  var NEXT_TOOL_JOURNEY = {
    'bmi-calculator.html': { name: 'WHR Calculator Pro (Belly Fat Risk)', url: '/whr-calculator.html' },
    'whr-calculator.html': { name: 'Calorie Deficit Pro (Fat Loss Plan)', url: '/calorie-deficit.html' },
    'body-fat-calculator.html': { name: 'FFMI Calculator (Muscle Mass)', url: '/ffmi-calculator.html' },
    'calorie-calculator.html': { name: 'Macro Calculator Pro (Protein/Carbs)', url: '/macro-calculator.html' },
    'calorie-deficit.html': { name: 'Macro Calculator Pro', url: '/macro-calculator.html' },
    'ascvd-risk-calculator.html': { name: 'Vascular Age Calculator', url: '/vascular-age-calculator.html' },
    'heart-risk-calculator.html': { name: 'Heart Rate Training Zones', url: '/heart-rate-calculator.html' },
    'pregnancy-calculator.html': { name: 'DRI Nutrient & Vitamin Guide', url: '/dri-calculator.html' },
    'ovulation-calculator.html': { name: 'Pregnancy Due Date Calculator', url: '/pregnancy-calculator.html' },
    'sleep-cycle-calculator.html': { name: 'Sleep Debt Calculator', url: '/sleep-debt-calculator.html' }
  };

  /* ============================================================
     3. TOOLS DIRECTORY (AI Router ke liye)
     ============================================================ */
  var TOOLS_DIRECTORY = [
    { keys: ['bmi', 'weight', 'motapa', 'vajan'], name: 'BMI Calculator (Indian + WHO)', url: '/bmi-calculator.html' },
    { keys: ['belly', 'waist', 'whr', 'tofi', 'pet'], name: 'WHR Calculator Pro', url: '/whr-calculator.html' },
    { keys: ['body fat', 'fat %', 'charbi'], name: 'Body Fat Calculator', url: '/body-fat-calculator.html' },
    { keys: ['army', 'military'], name: 'Army Body Fat Test', url: '/army-body-fat.html' },
    { keys: ['calorie', 'deficit', 'fat loss', 'diet'], name: 'Calorie Deficit Pro', url: '/calorie-deficit.html' },
    { keys: ['macro', 'protein', 'carb'], name: 'Macro Calculator Pro', url: '/macro-calculator.html' },
    { keys: ['keto', 'ketosis'], name: 'Keto Calculator Pro', url: '/keto-calculator.html' },
    { keys: ['heart', 'ascvd', 'bp', 'cholesterol'], name: 'ASCVD Risk Calculator', url: '/ascvd-risk-calculator.html' },
    { keys: ['pregnancy', 'due date', 'pregnant'], name: 'Pregnancy Calculator Pro', url: '/pregnancy-calculator.html' },
    { keys: ['ovulation', 'fertile', 'period', 'pcos'], name: 'Ovulation Calculator Pro', url: '/ovulation-calculator.html' },
    { keys: ['sleep', 'neend', 'insomnia'], name: 'Sleep Cycle Calculator', url: '/sleep-cycle-calculator.html' },
    { keys: ['water', 'hydration', 'pani'], name: 'Daily Water Intake', url: '/water-intake-calculator.html' },
    { keys: ['muscle', 'ffmi', 'bulk', 'gym'], name: 'FFMI Calculator', url: '/ffmi-calculator.html' }
  ];

  /* ============================================================
     4. HELPER FUNCTIONS
     ============================================================ */
  function getRegionCode() {
    var code = localStorage.getItem('hc_region') || 'IN';
    return HC_REGIONS[code] ? code : 'IN';
  }

  function getRegionCfg() {
    return HC_REGIONS[getRegionCode()];
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ============================================================
     5. SMART RESULT CARD RENDERER
     ============================================================ */
  window.renderSmartResultCard = function (opts) {
    opts = opts || {};
    var container = document.getElementById(opts.containerId || 'smartResultBox');

    if (!container) {
      container = document.createElement('div');
      container.id = 'smartResultBox';
      var anchor = document.querySelector('.result-box, .result-card, #result, .results') ||
                   document.querySelector('main') ||
                   document.body;
      anchor.appendChild(container);
    }

    var code = getRegionCode();
    var cfg = getRegionCfg();
    var pageSlug = window.location.pathname.split('/').pop() || 'tool';
    var toolId = opts.toolId || pageSlug;
    var toolName = opts.toolName || document.title.split(':')[0].trim() || 'Health Tool';
    var displayValue = opts.displayValue || '';
    var summary = opts.summary || '';

    /* 5a. Save & Compare Local Progress History (No Login Needed) */
    var storageKey = 'hc_history_' + toolId;
    var prev = null;
    try { prev = JSON.parse(localStorage.getItem(storageKey)); } catch (e) {}

    var historyBadge = '✅ Saved privately on your device for next visit';
    if (prev && prev.value && prev.value !== displayValue) {
      historyBadge = '📈 Last checked (' + escapeHtml(prev.date) + '): <strong>' + escapeHtml(prev.value) + '</strong> → Now: <strong>' + escapeHtml(displayValue) + '</strong>';
    } else if (prev && prev.value === displayValue) {
      historyBadge = '🔄 Checked again today (Matches your ' + escapeHtml(prev.date) + ' record)';
    }

    if (displayValue) {
      try {
        localStorage.setItem(storageKey, JSON.stringify({
          value: displayValue,
          date: new Date().toLocaleDateString()
        }));
      } catch (e) {}
    }

    /* 5b. Next Tool & WhatsApp Share Link */
    var nextTool = opts.nextTool || NEXT_TOOL_JOURNEY[pageSlug] || { name: 'Explore All 37 Tools', url: '/index.html#tools' };
    var waText = encodeURIComponent(
      'My ' + toolName + ' Result on HealthCalc.in (' + cfg.name + '): ' + displayValue +
      (summary ? ' (' + summary + ')' : '') + '. Check yours free: ' + window.location.href
    );

    /* 5c. Build HTML */
    var mealsHtml = cfg.meals.map(function (m) {
      return '<li>' + escapeHtml(m) + '</li>';
    }).join('');

    container.innerHTML =
      '<div style="border:2px solid #dbeafe;border-radius:16px;padding:18px;margin-top:18px;background:#f8fafc;color:#1e293b;text-align:left;font-family:Inter,sans-serif;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;border-bottom:1px solid #e2e8f0;padding-bottom:10px;">' +
          '<span style="font-size:12px;font-weight:700;color:#1e40af;">🌍 Standard: ' + escapeHtml(cfg.standard) + '</span>' +
          '<span style="font-size:12px;color:#475569;">' + historyBadge + '</span>' +
        '</div>' +

        '<div style="margin-top:12px;background:#ffffff;padding:12px;border-radius:10px;border:1px solid #e2e8f0;">' +
          '<strong style="font-size:13px;color:#0f172a;">🥗 Sample Daily Meal Idea (' + escapeHtml(cfg.name) + '):</strong>' +
          '<ul style="margin:6px 0 0 18px;font-size:13px;color:#334155;line-height:1.5;">' + mealsHtml + '</ul>' +
        '</div>' +

        '<div style="margin-top:12px;background:#ffffff;padding:12px;border-radius:10px;border:1px solid #e2e8f0;">' +
          '<strong style="font-size:13px;color:#0f172a;">🛒 ' + escapeHtml(cfg.offer.title) + '</strong>' +
          '<p style="font-size:13px;color:#475569;margin:6px 0;">' + escapeHtml(cfg.offer.desc) + '</p>' +
          '<a href="' + escapeHtml(cfg.offer.url) + '" target="_blank" rel="sponsored nofollow noopener" ' +
            'style="display:inline-block;background:#2563eb;color:#fff;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:700;text-decoration:none;">' +
            escapeHtml(cfg.offer.btn) +
          '</a>' +
        '</div>' +

        '<div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;">' +
          '<button onclick="openHcAiWithContext(\'' + escapeHtml(toolName) + '\', \'' + escapeHtml(displayValue) + '\')" ' +
            'style="flex:1;min-width:140px;background:#dc2626;color:#fff;border:none;padding:10px 14px;border-radius:10px;font-weight:700;font-size:13px;cursor:pointer;">' +
            '✨ AI se Plan Samjhein' +
          '</button>' +
          '<a href="https://wa.me/?text=' + waText + '" target="_blank" rel="noopener" ' +
            'style="flex:1;min-width:140px;background:#25d366;color:#fff;border:none;padding:10px 14px;border-radius:10px;font-weight:700;font-size:13px;text-decoration:none;text-align:center;">' +
            '📲 WhatsApp par Save Karein' +
          '</a>' +
        '</div>' +

        '<div style="margin-top:12px;text-align:center;">' +
          '<a href="' + escapeHtml(nextTool.url) + '" ' +
            'style="display:inline-block;color:#dc2626;font-weight:700;font-size:13px;text-decoration:none;">' +
            'Next: ' + escapeHtml(nextTool.name) + ' →' +
          '</a>' +
        '</div>' +
      '</div>';
  };

  /* ============================================================
     6. FLOATING AI ROUTER WIDGET
     ============================================================ */
  function injectFloatingAssistant() {
    if (document.getElementById('hcSmartAiFab')) return;

    var fab = document.createElement('button');
    fab.id = 'hcSmartAiFab';
    fab.type = 'button';
    fab.innerHTML = '✨ Ask AI Health Router';
    fab.style.cssText =
      'position:fixed;bottom:20px;right:20px;background:linear-gradient(135deg,#dc2626,#991b1b);' +
      'color:#fff;border:none;padding:13px 18px;border-radius:50px;font-weight:700;font-size:13px;' +
      'cursor:pointer;box-shadow:0 10px 25px rgba(220,38,38,0.35);z-index:9999;';

    var modal = document.createElement('div');
    modal.id = 'hcSmartAiModal';
    modal.style.cssText =
      'display:none;position:fixed;bottom:76px;right:20px;width:340px;max-width:calc(100vw - 40px);' +
      'background:#fff;border:1px solid #e2e8f0;border-radius:16px;' +
      'box-shadow:0 20px 45px rgba(0,0,0,0.2);z-index:9999;overflow:hidden;' +
      'font-family:Inter,sans-serif;color:#1e293b;';

    modal.innerHTML =
      '<div style="background:linear-gradient(135deg,#dc2626,#991b1b);color:#fff;padding:12px 14px;' +
        'font-weight:700;font-size:14px;display:flex;justify-content:space-between;align-items:center;">' +
        '<span>🤖 HealthCalc 37-Tools AI</span>' +
        '<button id="hcSmartAiClose" style="background:none;border:none;color:#fff;font-size:18px;cursor:pointer;">✕</button>' +
      '</div>' +
      '<div id="hcSmartAiBody" style="padding:12px;max-height:280px;overflow-y:auto;font-size:13px;line-height:1.5;">' +
        '<p>Apna health goal likhein (jaise <em>"belly fat kam karna hai"</em> ya <em>"daily protein"</em>) — ' +
        'main aapke desh ke standards ke hisaab se best tool bataunga.</p>' +
      '</div>' +
      '<div style="display:flex;border-top:1px solid #e2e8f0;">' +
        '<input id="hcSmartAiInput" type="text" placeholder="Ask about BMI, belly fat, diet..." ' +
          'style="flex:1;border:none;padding:12px;outline:none;font-size:13px;background:transparent;color:#1e293b;" />' +
        '<button id="hcSmartAiSend" style="background:#dc2626;color:#fff;border:none;padding:0 16px;font-weight:700;font-size:13px;cursor:pointer;">Ask</button>' +
      '</div>';

    document.body.appendChild(fab);
    document.body.appendChild(modal);

    fab.onclick = function () {
      modal.style.display = (modal.style.display === 'block') ? 'none' : 'block';
    };

    document.getElementById('hcSmartAiClose').onclick = function () {
      modal.style.display = 'none';
    };

    function handleQuery(customText) {
      var input = document.getElementById('hcSmartAiInput');
      var q = (customText || input.value).trim();
      if (!q) return;
      if (!customText) input.value = '';

      var body = document.getElementById('hcSmartAiBody');
      var cfg = getRegionCfg();
      body.innerHTML += '<p style="margin-top:8px;"><strong>You:</strong> ' + escapeHtml(q) + '</p>';

      var lower = q.toLowerCase();
      var matches = TOOLS_DIRECTORY.filter(function (t) {
        return t.keys.some(function (k) { return lower.includes(k); });
      }).slice(0, 2);

      if (matches.length === 0) {
        matches = [
          { name: 'BMI Calculator', url: '/bmi-calculator.html' },
          { name: 'Calorie Deficit Pro', url: '/calorie-deficit.html' }
        ];
      }

      var linksHtml = matches.map(function (m) {
        return '<a href="' + escapeHtml(m.url) + '" ' +
          'style="display:inline-block;margin:6px 6px 0 0;padding:6px 10px;background:#fef2f2;color:#dc2626;' +
          'border-radius:8px;font-weight:700;text-decoration:none;font-size:12px;">' +
          'Open ' + escapeHtml(m.name) + ' →</a>';
      }).join('');

      body.innerHTML +=
        '<div style="margin-top:8px;padding:10px;background:#f8fafc;border-radius:10px;">' +
          '<strong>AI (' + escapeHtml(cfg.name) + ' · ' + escapeHtml(cfg.standard) + '):</strong><br>' +
          'Is goal ke liye neeche diye gaye calculators se apna exact score check karein:<br>' +
          linksHtml +
        '</div>';

      body.scrollTop = body.scrollHeight;
    }

    document.getElementById('hcSmartAiSend').onclick = function () { handleQuery(); };
    document.getElementById('hcSmartAiInput').onkeydown = function (e) {
      if (e.key === 'Enter') handleQuery();
    };

    window.openHcAiWithContext = function (toolName, val) {
      modal.style.display = 'block';
      handleQuery('Mera ' + toolName + ' result ' + val + ' aaya hai, agla step kya hona chahiye?');
    };
  }

  /* ============================================================
     7. AUTO-INIT ON DOM READY
     ============================================================ */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectFloatingAssistant);
  } else {
    injectFloatingAssistant();
  }
})();
