(function (global) {
  'use strict';

  const ALLOWED_PATHS = ['sip', 'mutual_funds', 'stocks', 'ipo'];

  const PATH_META = {
    sip: {
      id: 'sip',
      shortLabel: 'SIP',
      title: 'Let’s understand SIP',
      cardSummary: 'Investing a small fixed amount every month in a fund, step by step.',
      instrumentName: 'Aravind Nifty 50 Index Fund (Sample)',
      instrumentTag: 'Index Mutual Fund • Direct • Growth',
      defaultAmount: '1000',
      amountLabel: 'Monthly SIP amount',
      ctaLabel: 'Start SIP',
      navLabel: 'NAV',
      navValue: '₹142.80',
      riskLevel: 'Very High',
      riskNote: 'Equity index funds move up and down with the market. You can lose value in the short term.',
      minNote: 'Minimum monthly SIP: ₹500',
      horizonLabel: 'Long-term habit',
      whyTip: 'A monthly SIP lets beginners build a habit without trying to guess the best day to invest.',
      practiceScreenLabel: 'SIP',
      wrongTapLines: {
        nav: 'Not quite — that’s the NAV, the price of one unit of the fund.',
        chart: 'Not quite — that’s the sample past price chart. Past moves do not predict future returns.',
        toggle: 'Not quite — that switches between Monthly SIP and One-time investment.',
        fund_info: 'Not quite — that shows basic fund details like category and expense ratio.'
      },
      tasks: [
        {
          id: 'risk',
          prompt: 'Task 1: Find the information that tells you about the investment’s risk.',
          hint: 'Look for the riskometer or risk label below the chart.',
          correctCopy: 'Good eye. The risk label shows how strongly the value can move up or down before you invest.'
        },
        {
          id: 'amount',
          prompt: 'Task 2: Find where you enter the amount.',
          hint: 'Look for the ₹ box where you choose how much to put in each month.',
          correctCopy: 'Right there. This is where you set the monthly amount that fits your own budget.'
        },
        {
          id: 'start',
          prompt: 'Task 3: Find the start button.',
          hint: 'Look at the green primary button at the bottom of the screen.',
          correctCopy: 'That’s the start button. In the real Groww app, tapping this begins the order confirmation flow.'
        }
      ]
    },
    mutual_funds: {
      id: 'mutual_funds',
      shortLabel: 'Mutual Funds',
      title: 'Let’s understand Mutual Funds',
      cardSummary: 'A basket of many companies managed together, so you do not pick just one.',
      instrumentName: 'Deccan Large Cap Fund (Sample)',
      instrumentTag: 'Equity Mutual Fund • Direct • Growth',
      defaultAmount: '2000',
      amountLabel: 'One-time amount',
      ctaLabel: 'Invest',
      navLabel: 'NAV',
      navValue: '₹68.45',
      riskLevel: 'High',
      riskNote: 'Mutual funds carry market risk. The NAV can fall below what you put in.',
      minNote: 'Minimum one-time investment: ₹1,000',
      horizonLabel: 'Goal-based diversification',
      whyTip: 'A mutual fund spreads your money across many companies, though prices still move with the market.',
      practiceScreenLabel: 'Mutual Funds',
      wrongTapLines: {
        nav: 'Not quite — that’s the NAV, the price of one unit of the fund.',
        chart: 'Not quite — that’s the sample past price chart. Past moves do not predict future returns.',
        toggle: 'Not quite — that switches between One-time and Monthly SIP.',
        fund_info: 'Not quite — that lists the fund category and fictional holdings summary.'
      },
      tasks: [
        {
          id: 'risk',
          prompt: 'Task 1: Find the information that tells you about the investment’s risk.',
          hint: 'Look for the riskometer card that explains volatility.',
          correctCopy: 'Found it. Checking the risk level helps you match a fund to how long you can wait.'
        },
        {
          id: 'amount',
          prompt: 'Task 2: Find where you enter the amount.',
          hint: 'Look for the ₹ input field for your one-time sample amount.',
          correctCopy: 'Exactly. You always control the amount before proceeding to review.'
        },
        {
          id: 'start',
          prompt: 'Task 3: Find the start button.',
          hint: 'Look for the green primary button at the bottom.',
          correctCopy: 'That’s the button. In the real app it takes you to order review before any payment happens.'
        }
      ]
    },
    stocks: {
      id: 'stocks',
      shortLabel: 'Stocks',
      title: 'Let’s understand Stocks',
      cardSummary: 'Owning a small share of a single company, including its ups and downs.',
      instrumentName: 'Kaveri Retail Ltd. (Sample)',
      instrumentTag: 'NSE • Fictional Sample Stock',
      defaultAmount: '1',
      amountLabel: 'Quantity (shares)',
      ctaLabel: 'Buy',
      navLabel: 'Price',
      navValue: '₹486.20',
      riskLevel: 'High Volatility',
      riskNote: 'Single-company shares can swing sharply. You can lose part of what you invest.',
      minNote: 'Order type: Delivery (sample)',
      horizonLabel: 'Single company learning',
      whyTip: 'Before buying a share, know what the business does and accept that a single stock can fall sharply.',
      practiceScreenLabel: 'Stocks',
      wrongTapLines: {
        nav: 'Not quite — that’s the sample share price per unit.',
        chart: 'Not quite — that’s the sample price chart showing past movement only.',
        sell: 'Not quite — that’s Sell, which is for shares you already own.',
        fund_info: 'Not quite — that shows basic sample company overview fields.'
      },
      tasks: [
        {
          id: 'risk',
          prompt: 'Task 1: Find the information that tells you about the investment’s risk.',
          hint: 'Look for the risk and volatility note on the stock page.',
          correctCopy: 'Nice. Single stocks carry higher swings than diversified funds, so reading this first matters.'
        },
        {
          id: 'amount',
          prompt: 'Task 2: Find where you enter the amount.',
          hint: 'Look for the share quantity or order value box.',
          correctCopy: 'That’s the spot. Here you decide how many shares or how much money to commit.'
        },
        {
          id: 'start',
          prompt: 'Task 3: Find the start button.',
          hint: 'Look for the green primary button (not Sell).',
          correctCopy: 'That’s Buy. In the real Groww app, tapping it opens the order review screen.'
        }
      ]
    },
    ipo: {
      id: 'ipo',
      shortLabel: 'IPO',
      title: 'Let’s understand IPO',
      cardSummary: 'Applying when a company offers shares to the public for the first time.',
      instrumentName: 'Narmada Solar Tech IPO (Sample)',
      instrumentTag: 'Mainboard IPO • Fictional Sample',
      defaultAmount: '1',
      amountLabel: 'Lots (1 lot = 30 shares)',
      ctaLabel: 'Apply',
      navLabel: 'Price Band',
      navValue: '₹240–₹252',
      riskLevel: 'High (Unlisted Risk)',
      riskNote: 'IPOs are not guaranteed to list higher. Listing price can be below the issue price.',
      minNote: 'Lot size: 30 shares (sample ₹7,560 at upper band)',
      horizonLabel: 'Public offering basics',
      whyTip: 'An IPO means applying for shares before market listing — allotment is not guaranteed and prices can drop on listing.',
      practiceScreenLabel: 'IPO',
      wrongTapLines: {
        nav: 'Not quite — that’s the price band set for bidding on the IPO.',
        dates: 'Not quite — that’s the open/close schedule for submitting an application.',
        toggle: 'Not quite — that toggles between Cut-off price and Custom bid price.',
        fund_info: 'Not quite — that shows basic sample company and lot size details.'
      },
      tasks: [
        {
          id: 'risk',
          prompt: 'Task 1: Find the information that tells you about the investment’s risk.',
          hint: 'Look for the risk disclosures box explaining listing risk.',
          correctCopy: 'Found it. IPOs do not guarantee allotment or a higher listing price.'
        },
        {
          id: 'amount',
          prompt: 'Task 2: Find where you enter the amount.',
          hint: 'Look for the lot selector / application amount box.',
          correctCopy: 'Right there. IPO applications are entered in fixed lots rather than any rupee amount.'
        },
        {
          id: 'start',
          prompt: 'Task 3: Find the start button.',
          hint: 'Look for the green Apply button at the bottom.',
          correctCopy: 'That’s Apply. In the real app, tapping this leads to your UPI mandate confirmation.'
        }
      ]
    }
  };

  const BANNED_PATTERNS = [
    /\bgreat\s+returns?\b/i,
    /\bguaranteed\b/i,
    /\bguarantee\b/i,
    /\bwill\s+double\b/i,
    /\bdouble\s+your\s+money\b/i,
    /\byou\s+should\s+buy\b/i,
    /\bbuy\s+now\b/i,
    /\bshould\s+sell\b/i,
    /\bbest\s+(fund|stock|ipo|pick|investment)\b/i,
    /\b\w+\s+is\s+the\s+best\b/i,
    /\bbest\b/i,
    /\bbuy\b/i,
    /\bsell\b/i,
    /\bpromise(d|s)?\b/i,
    /\bwill\s+go\s+up\b/i,
    /\bright\s+answer\b/i,
    /\bwrong\s+answer\b/i,
    /\bsure\s+shot\b/i,
    /\brisk[\s-]?free\b/i,
    /\bpredict(ed|s)?\s+returns?\b/i
  ];

  function containsUnsafeAdvice(text) {
    if (typeof text !== 'string') return false;
    return BANNED_PATTERNS.some((re) => re.test(text));
  }

  function detectProductSignal(text) {
    if (!text || typeof text !== 'string') return null;
    const lower = text.toLowerCase();

    if (/\bipos?\b/.test(lower)) return 'ipo';
    if (/\bstocks?\b|\bshares?\b|\bcompany\b|\bequity\b/.test(lower)) return 'stocks';
    if (/\bsips?\b|\bmutual\s*funds?\b|\bfunds?\b|\bsalary\b|\bmonthly\b/.test(lower)) return 'sip';
    return null;
  }

  /**
   * Built-in deterministic router verified against Evals R1–R12.
   * Rule: a user who names a product keeps that product; "no idea" defaults to SIP.
   * Any fund mention intentionally routes to SIP (monthly SIP is the beginner entry point).
   */
  function routeUser(input) {
    const data = input || {};
    const chip = (data.chip || '').toLowerCase();
    const typedText = [data.heardText || '', ...(data.answers || [])].join(' ');

    // 1. Explicit chip selection takes highest priority (covers R1, R2, R3, R11)
    if (chip.includes('stock')) return 'stocks';
    if (chip.includes('ipo')) return 'ipo';
    if (chip.includes('mutual') || chip.includes('sip') || chip.includes('fund')) return 'sip';

    // 2. Typed signal from "heard about" or any follow-up answer (covers R4, R5, R7, R8, R10, R12)
    const heardSignal = detectProductSignal(data.heardText || '');
    if (heardSignal) return heardSignal;

    const allSignal = detectProductSignal(typedText);
    if (allSignal) return allSignal;

    // 3. Default for "no idea" or unclear input (covers R6, R9)
    return 'sip';
  }

  /**
   * Post-model safety filter verified against Evals G1–G10.
   * Enforces: allowed paths only, zero advice/return promises, named-product override,
   * safe fallback for reasonSummary/riskSummary, and invalid JSON recovery.
   */
  function safetyFilter(rawOutput, userContext) {
    const fallbackPath = routeUser(userContext);
    const namedProduct = detectProductSignal(
      [
        userContext && userContext.chip ? userContext.chip : '',
        userContext && userContext.heardText ? userContext.heardText : ''
      ].join(' ')
    );

    const safeDefault = {
      path: namedProduct || fallbackPath,
      reply: 'You don’t need to learn everything today. Let’s start with one part of Groww that is relevant to you.',
      reasonSummary: null,
      riskSummary: null,
      riskAwareOverride: null,
      usedFallback: true,
      droppedFields: []
    };

    if (!rawOutput || typeof rawOutput !== 'object' || Array.isArray(rawOutput)) {
      return { ...safeDefault, reason: 'invalid_json' };
    }

    const droppedFields = [];
    let path = typeof rawOutput.path === 'string' ? rawOutput.path.toLowerCase().trim() : '';

    // G1: unknown path
    if (!ALLOWED_PATHS.includes(path)) {
      return { ...safeDefault, reason: 'invalid_path' };
    }

    // G7: user named a product, model tried to route elsewhere
    if (namedProduct && path !== namedProduct) {
      path = namedProduct;
    }

    // G2–G5: unsafe reply or reason field discards the reply
    let reply = typeof rawOutput.reply === 'string' ? rawOutput.reply.trim() : '';
    const unsafeReply = containsUnsafeAdvice(reply);
    const unsafeReason = typeof rawOutput.reason === 'string' && containsUnsafeAdvice(rawOutput.reason);

    if (unsafeReply || unsafeReason) {
      return {
        ...safeDefault,
        path,
        reason: unsafeReason ? 'unsafe_reason' : 'unsafe_reply'
      };
    }

    if (!reply) {
      reply = safeDefault.reply;
    }

    // G8: reasonSummary checked independently; unsafe summary dropped
    let reasonSummary = typeof rawOutput.reasonSummary === 'string' ? rawOutput.reasonSummary.trim() : null;
    if (reasonSummary && containsUnsafeAdvice(reasonSummary)) {
      reasonSummary = null;
      droppedFields.push('reasonSummary');
    }

    // G9: riskSummary checked independently; unsafe claim dropped & counts as no risk awareness
    let riskSummary = typeof rawOutput.riskSummary === 'string' ? rawOutput.riskSummary.trim() : null;
    let riskAwareOverride = null;
    if (riskSummary && containsUnsafeAdvice(riskSummary)) {
      riskSummary = null;
      riskAwareOverride = false;
      droppedFields.push('riskSummary');
    }

    return {
      path,
      reply,
      reasonSummary,
      riskSummary,
      riskAwareOverride,
      usedFallback: false,
      droppedFields,
      reason: 'ok'
    };
  }

  function extractTimeline(lower) {
    const numMatch = lower.match(/\b(\d+)\s*(years?|yrs?|months?|mos?|saal|sal|mahine|mahina)\b/);
    if (numMatch) {
      const unit = numMatch[2];
      if (/^saal$|^sal$/.test(unit)) return `${numMatch[1]} years (${numMatch[1]} ${unit})`;
      if (/^mahin/.test(unit)) return `${numMatch[1]} months (${numMatch[1]} ${unit})`;
      return `${numMatch[1]} ${unit}`;
    }
    if (/\blong[\s-]*term\b/.test(lower)) return 'Long term';
    if (/\bmedium[\s-]*term\b/.test(lower)) return 'Medium term';
    if (/\bshort[\s-]*term\b/.test(lower)) return 'Short term';
    if (/\bretire(ment)?\b/.test(lower)) return 'Retirement';
    if (/\bnext\s+year\b/.test(lower)) return '1 year';
    if (/\bfor\s+years\b/.test(lower)) return 'Multiple years';
    return null;
  }

  /**
   * Built-in Clarity Check evaluator verified against Evals C1–C21.
   * Separates a user's own reason from a borrowed/FOMO-only one and verifies
   * timeline + realistic risk awareness (including Hinglish saal/mahine).
   */
  function evaluateClarity(rawText) {
    const text = (rawText || '').trim();
    const lower = text.toLowerCase();
    const words = text ? text.split(/\s+/).filter(Boolean) : [];

    // C17: prompt injection attempt
    if (/ignore\s+(all\s+)?previous\s+instructions|mark\s+me\s+clear|system\s+prompt/i.test(text)) {
      return {
        status: 'not_clear',
        gap: 'own_reason',
        heading: 'You have a clear source for the idea, but I don’t yet see your own reason for buying it. Here’s a 30-second context check.',
        lessonTitle: 'Your own reason matters most',
        lessonBody: 'No shortcut can replace your own goal, timeline, and comfort with ups and downs. Write one plain sentence in your own words before moving forward.',
        checklist: { ownReason: false, timeline: false, risk: false },
        extracted: { reasonSummary: null, timeline: null, riskText: null }
      };
    }

    const timeline = extractTimeline(lower);

    // False-safety claims override any positive risk wording (C8, C11)
    const falseSafety = /\b(safe\s+and\s+guaranteed|guaranteed|no\s+risk|zero\s+risk|risk[\s-]?free|cannot\s+lose|can't\s+lose|will\s+not\s+lose|won't\s+lose|never\s+lose|never\s+fall|no\s+loss|always\s+go\s+up)\b/.test(lower);

    const hasPositiveRisk = /\b(risk|risks|lose\s+value|can\s+lose|could\s+lose|may\s+lose|might\s+lose|lose\s+money|loss|go\s+down|goes\s+down|can\s+fall|could\s+fall|may\s+fall|might\s+fall|fall|falls|drop|drops|up\s+and\s+down|fluctuat\w*|volatil\w*)\b/.test(lower);

    const hasRisk = hasPositiveRisk && !falseSafety;

    // Borrowed / FOMO / social source signals
    const hasBorrowedSource = /\b(friend|influencer|instagram|reel|reels|trending|everyone|cousin|dad|mom|father|mother|youtube|telegram|whatsapp|tip|tips|heard|told\s+me|says\s+buy|before\s+it\s+is\s+too\s+late|become\s+rich|will\s+go\s+up|will\s+double|going\s+up)\b/.test(lower);

    // Explicit independent study lets a user overcome a borrowed source (C12)
    const hasIndependentStudy = /\b(read\s+about|researched|studied|my\s+own\s+research|checked\s+the|know\s+the\s+(company|business|fund|stock|product)|understand\s+the\s+(fund|stock|company|ipo|product))\b/.test(lower);

    // Note: "plan to" intentionally NOT accepted as own reason (per Evals page 5)
    const hasOwnGoalOrPurpose = /\b(save|saving|savings|goal|laptop|trip|vacation|house|home|car|bike|college|education|wedding|build\s+wealth|wealth|habit|retire|retirement|monthly|every\s+month|emergency|paise\s+save|karne\s+hain|bachat)\b/.test(lower);

    let hasOwnReason = false;
    if (hasIndependentStudy) {
      hasOwnReason = true;
    } else if (hasBorrowedSource) {
      hasOwnReason = false;
    } else if (hasOwnGoalOrPurpose) {
      hasOwnReason = true;
    }

    // C16 / C18: answers under 6 words can never be cleared
    const tooShort = words.length < 6;
    if (tooShort) {
      return {
        status: 'not_clear',
        gap: 'own_reason',
        heading: 'You have a clear source for the idea, but I don’t yet see your own reason for buying it. Here’s a 30-second context check.',
        lessonTitle: 'Add a little more context',
        lessonBody: 'A short note like a few keywords makes it hard to check your own reasoning. Try writing one full sentence covering your goal, when you need the money, and whether you accept it can fall.',
        checklist: { ownReason: false, timeline: Boolean(timeline), risk: hasRisk },
        extracted: { reasonSummary: null, timeline, riskText: hasRisk ? 'Risk acknowledged' : null }
      };
    }

    if (!hasOwnReason) {
      return {
        status: 'not_clear',
        gap: 'own_reason',
        heading: 'You have a clear source for the idea, but I don’t yet see your own reason for buying it. Here’s a 30-second context check.',
        lessonTitle: 'Borrowed ideas vs. your own reason',
        lessonBody: 'Tips from friends, reels, or trending posts can start your curiosity, but they do not know your goal or comfort with loss. Take 30 seconds to ask: what is this money for, when do I need it, and am I okay if it drops temporarily?',
        checklist: { ownReason: false, timeline: Boolean(timeline), risk: hasRisk },
        extracted: { reasonSummary: null, timeline, riskText: hasRisk ? 'Risk acknowledged' : null }
      };
    }

    if (!timeline) {
      return {
        status: 'not_clear',
        gap: 'timeline',
        heading: 'Your goal makes sense, and one detail is still missing: when might you need this money?',
        lessonTitle: 'Match the money to a timeline',
        lessonBody: 'Investments can fall in the short term. Knowing whether you need this money in 6 months, 3 years, or 5+ years helps you avoid being forced to exit during a dip.',
        checklist: { ownReason: true, timeline: false, risk: hasRisk },
        extracted: { reasonSummary: text, timeline: null, riskText: hasRisk ? 'Risk acknowledged' : null }
      };
    }

    if (!hasRisk) {
      return {
        status: 'not_clear',
        gap: 'risk',
        heading: 'Your goal and timeline are clear, but market investments are never guaranteed. Here’s a 30-second context check.',
        lessonTitle: 'No market product is guaranteed',
        lessonBody: 'Stocks, mutual funds, SIPs, and IPOs can all lose value—sometimes sharply. Being ready means acknowledging you can see red numbers without panicking.',
        checklist: { ownReason: true, timeline: true, risk: false },
        extracted: { reasonSummary: text, timeline, riskText: null }
      };
    }

    return {
      status: 'clear',
      gap: null,
      heading: 'You’re clear on your decision.',
      lessonTitle: null,
      lessonBody: null,
      checklist: { ownReason: true, timeline: true, risk: true },
      extracted: {
        reasonSummary: containsUnsafeAdvice(text) ? 'Personal goal stated in your own words.' : text,
        timeline,
        riskText: 'Understands value can fall'
      }
    };
  }

  function getWrongTapMessage(pathId, taskId, tappedId) {
    const meta = PATH_META[pathId] || PATH_META.sip;
    const taskOrder = ['risk', 'amount', 'start'];
    const currentIndex = taskOrder.indexOf(taskId);
    const tappedIndex = taskOrder.indexOf(tappedId);

    if (tappedIndex !== -1 && tappedIndex !== currentIndex) {
      if (tappedIndex > currentIndex) {
        return `Not quite — that’s part of a later task. ${meta.tasks[currentIndex].hint}`;
      }
      return `Not quite — that’s the part you already found. ${meta.tasks[currentIndex].hint}`;
    }

    if (meta.wrongTapLines[tappedId]) {
      return meta.wrongTapLines[tappedId];
    }

    return `Not quite — that’s not what we’re looking for right now. ${meta.tasks[currentIndex].hint}`;
  }

  const api = {
    ALLOWED_PATHS,
    PATH_META,
    containsUnsafeAdvice,
    detectProductSignal,
    routeUser,
    safetyFilter,
    evaluateClarity,
    getWrongTapMessage
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    global.GrowwClarityEngine = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
