// Shared pure data and deterministic domain models for RedBridge Studio.
// Imported by script.js (the live page) and bridge/bridge-actions.js (cross-origin read bridge).
// Contains no DOM startup side effects so the bridge iframe can import it safely.

export class StudioData {
  static CONTACT_EMAIL = "hello@redbridgestudio.co";

  static TIERS = [
    {
      id: "pilot",
      name: "Pilot Audit & Launch Kit",
      priceUsd: 1500,
      priceDisplay: "$1,500 one-time",
      cadence: "one-time",
      selectValue: "Pilot Audit & Launch Kit ($1,500 one-time)",
      summary: "Validate real Chinese demand and launch your official RedNote presence in 14 days.",
      deliverables: [
        "Official brand positioning & native Mandarin messaging playbook",
        "Competitor & high-intent Chinese search keyword tear-down",
        "Blue-V cross-border verification roadmap (no Chinese WFOE needed)",
        "10 native RedNote posts (headlines, cover design direction & copy)",
        "5 micro-KOC seeding briefs ready for immediate creator outreach",
      ],
    },
    {
      id: "growth",
      name: "Growth Retainer",
      priceUsd: 2900,
      priceDisplay: "$2,900/mo",
      cadence: "monthly",
      selectValue: "Growth Retainer ($2,900/mo)",
      summary: "Hands-off monthly RedNote organic engine, community lead capture, and KOC seeding.",
      deliverables: [
        "16–20 native graphic & short-video RedNote posts per month",
        "Daily Mandarin community, comment & DM lead management",
        "15 micro-KOC seeding operations / month (vetting, briefing & QA)",
        "Bi-weekly executive English ROI, saves & search-rank report",
        "Month-to-month flexibility after initial 30-day sprint",
      ],
    },
    {
      id: "full_gtm",
      name: "Full China GTM & Ads",
      priceUsd: 4900,
      priceDisplay: "$4,900/mo",
      cadence: "monthly",
      selectValue: "Full China GTM & Ads ($4,900/mo)",
      summary: "Full-funnel China acquisition combining organic KOC trust with paid search & Douyin scale.",
      deliverables: [
        "Everything in Growth Retainer included",
        "Juguang (聚光) paid search & discovery ad amplification management",
        "Douyin cross-platform short-video adaptation & distribution",
        "1688 / China local fulfillment & cross-border checkout advisory",
        "Dedicated private Slack channel & weekly executive sync",
      ],
    },
  ];

  static TIER_SELECT_MAP = {
    unsure: "Unsure — Recommend in 3-Slide Audit",
    pilot: "Pilot Audit & Launch Kit ($1,500 one-time)",
    growth: "Growth Retainer ($2,900/mo)",
    full_gtm: "Full China GTM & Ads ($4,900/mo)",
  };

  static NICHES = {
    beauty: {
      id: "beauty",
      label: "Beauty & Skincare",
      selectValue: "Beauty & Skincare",
      kocLeadYield: 8.5,
      closeRate: 0.18,
      note: "High visual save-rate niche; thrives on routine & texture proof",
      recommendedTierId: "growth",
      searchQueries: [
        { zh: "成分党 精华测评 避坑", en: "Ingredient-first serum review & anti-hype guide" },
        { zh: "敏感肌修护 实测28天", en: "Sensitive-skin barrier repair 28-day diary" },
        { zh: "欧美小众护肤 无广实测", en: "Western niche skincare unsponsored real test" },
        { zh: "早C晚A 护肤公式 质地对比", en: "AM/PM routine formula & texture comparison" },
      ],
      hooks: [
        {
          format: "6-Slide Texture & Ingredient Teardown",
          zhTitle: "烂脸期实测28天：为什么欧美「精简成分党」配方反而更稳？",
          enGloss: "28-day barrier diary: why minimalist Western active formulas outperform cluttered routines.",
          cesTrigger: "High Saves (×4) via macro texture split-screen + plain-Mandarin ingredient breakdown.",
        },
        {
          format: "35s Daylight Routine Vlog",
          zhTitle: "通勤前3分钟实测：不搓泥、不泛白的极简护肤底妆公式",
          enGloss: "3-minute commuter routine test: zero-pilling texture proof in natural window light.",
          cesTrigger: "Comments (×4) & Shares (×8) from skin-type compatibility Q&A in comments.",
        },
      ],
      trap: {
        bad: "Literal Western efficacy claims ('clinically erases wrinkles in 7 days') or sterile white-background ads trigger RedNote shadow-throttling.",
        fix: "Frame around personal 28-day routine logs, sensory texture pours, and compliant cosmetic-grade ingredient literacy (成分党).",
      },
      roadmapFocus: "Overseas Blue-V verification + 10 daylight texture carousels + 15 skin-type micro-KOC 28-day diaries.",
    },
    "ai-saas": {
      id: "ai-saas",
      label: "AI / SaaS",
      selectValue: "AI / SaaS & Dev Tools",
      kocLeadYield: 10.5,
      closeRate: 0.14,
      note: "APAC builders & prosumers search workflow tutorials heavily",
      recommendedTierId: "pilot",
      searchQueries: [
        { zh: "AI效率工具 无代码工作流", en: "AI productivity tool & no-code workflow" },
        { zh: "一句话生成 实机演示", en: "One-prompt generation live demo" },
        { zh: "独立开发者 海外AI神器测评", en: "Indie developer global AI tool teardown" },
        { zh: "大学生毕设 提示词模板", en: "University portfolio & copy-paste prompt template" },
      ],
      hooks: [
        {
          format: "40s Split-Screen Live Build Demo",
          zhTitle: "不懂一行代码！我用这个海外AI工具15分钟跑通完整作品（附链接）",
          enGloss: "Zero code! Built a working playable/interactive output in 15 mins — browser link included.",
          cesTrigger: "Explosive Shares (×8) as builders and students tag teammates to try it tonight.",
        },
        {
          format: "6-Slide Prompt Blueprint Carousel",
          zhTitle: "以前肝两周的工作流，现在一句话出初稿还能手动微调？（附提示词）",
          enGloss: "Two weeks of legacy tooling vs. one prompt with full manual visual control (prompt pack inside).",
          cesTrigger: "Top Save rate (×4) + high-intent DM comment requests converting directly to global SaaS signups.",
        },
      ],
      trap: {
        bad: "Translating Silicon Valley VC jargon ('agentic orchestration benchmarks') or dropping an English URL without credit/access clarity.",
        fix: "Show live output in the first 2 seconds, include a Mandarin 3-Step Quickstart Card (free tier, browser access, prompt starter), and answer comments bilingually.",
      },
      roadmapFocus: "Zero-shipping SaaS funnel: UTM creator credit codes + 10 screen-recorded tutorials + RedNote/Bilibili indie-dev KOC wave.",
    },
    pet: {
      id: "pet",
      label: "Pet & Lifestyle",
      selectValue: "Pet & Lifestyle",
      kocLeadYield: 9.0,
      closeRate: 0.19,
      note: "Emotion-driven sharing + strong repeat brand trust",
      recommendedTierId: "growth",
      searchQueries: [
        { zh: "科学养宠 配料表避雷", en: "Science-first pet care & ingredient-label teardown" },
        { zh: "狗狗软便 益生菌推荐", en: "Probiotic & gut support for sensitive-stomach dogs" },
        { zh: "挑食狗 拌粮骨汤粉", en: "Picky-eater meal topper & bone broth" },
        { zh: "美国进口 宠物营养品测评", en: "Imported Western vet-formulated pet supplement review" },
      ],
      hooks: [
        {
          format: "5-Slide Clean-Label Teardown",
          zhTitle: "扒完10款宠物营养品配料表才懂：真正「零填充」的兽医配方长这样",
          enGloss: "After auditing 10 pet supplement labels: what a truly zero-filler whole-food formula looks like.",
          cesTrigger: "Bookmarked as shopping cheat sheets (Saves ×4) driving evergreen search indexing.",
        },
        {
          format: "30s Picky-Eater ASMR Bowl Challenge",
          zhTitle: "挑战让全网最挑食的比熊光盘：温水冲开拌粮的瞬间直接炫完！",
          enGloss: "Picky-eater Bichon test: warm topper hits the kibble and the bowl is licked clean.",
          cesTrigger: "Massive Shares (×8) among apartment-breed pet parents (Bichon, Corgi, Ragdoll cat).",
        },
      ],
      trap: {
        bad: "Medical cure claims ('treats diarrhea', 'cures allergies') trigger strict pet-health moderation; meme captions without back-of-pack proof lose trust.",
        fix: "Use gentle nutrition phrasing ('温和调理肠胃'), dosage charts by body weight, and real apartment-breed feeding footage.",
      },
      roadmapFocus: "US/EU entity Blue-V verification + multi-breed real feeding KOC seeding + compliant ingredient-first Q&A.",
    },
    wellness: {
      id: "wellness",
      label: "Wellness & Health",
      selectValue: "Wellness & Supplements",
      kocLeadYield: 7.5,
      closeRate: 0.16,
      note: "Ingredient transparency & long-form review posts convert best",
      recommendedTierId: "growth",
      searchQueries: [
        { zh: "脂质体维C 吸收率 智商税", en: "Liposomal Vitamin C bioavailability & hype check" },
        { zh: "液态胶原蛋白 不腥 实测", en: "Liquid collagen without fishy aftertaste review" },
        { zh: "早C晚胶原 熬夜肌内调公式", en: "Morning Vit C + Night Collagen late-night skin stack" },
        { zh: "英国小众保健品 Harrods必买", en: "Prestige Western niche supplements (Harrods/Selfridges)" },
      ],
      hooks: [
        {
          format: "6-Slide Delivery-Format Proof",
          zhTitle: "喝了3年口服内调才懂：为什么普通粉剂，真的不如「脂质体」液态条包？",
          enGloss: "3 years of oral wellness taught me why chalky powders lose to liposomal liquid sachets.",
          cesTrigger: "Captures ingredient-first (成分党) Saves (×4) and dosage/absorption comment threads.",
        },
        {
          format: "35s Commuter Tote & Taste Vlog",
          zhTitle: "熬夜打工人实测28天「早C晚胶原」，终于不用硬吞大药丸了！",
          enGloss: "28-day commuter diary: tear-and-drink citrus sachet with zero fishy taste or pill fatigue.",
          cesTrigger: "Bundles multi-SKU routine pairing while building diaspora & department-store prestige trust.",
        },
      ],
      trap: {
        bad: "Direct Western health claims ('boosts immunity', 'clinically repairs skin') trigger RedNote health-ad filters and 200-view throttling.",
        fix: "Shift to peer-diary framing: delivery mechanics, flavor/format delight, and relatable daily inner-glow routines.",
      },
      roadmapFocus: "Supplement compliance review + UK/US prestige origin storytelling + 15 oral-beauty & returnee micro-KOCs.",
    },
    hardware: {
      id: "hardware",
      label: "Outdoor / Coffee / Tech",
      selectValue: "Outdoor / Coffee / Tech Hardware",
      kocLeadYield: 8.0,
      closeRate: 0.15,
      note: "Aesthetic setup & gear teardowns drive high-AOV inquiries",
      recommendedTierId: "growth",
      searchQueries: [
        { zh: "桌面美学 极简装备清单", en: "Desk setup aesthetics & minimalist gear checklist" },
        { zh: "手冲咖啡器具 颜值与参数测评", en: "Pour-over coffee hardware design & spec review" },
        { zh: "轻量化露营装备 避坑指南", en: "Ultralight outdoor gear real-field buyer guide" },
        { zh: "海外小众工业设计 好物推荐", en: "Global boutique industrial design product discovery" },
      ],
      hooks: [
        {
          format: "6-Slide Industrial Design Teardown",
          zhTitle: "换掉桌上5件廉价配件后才发现：极简工业设计的质感差距有多大",
          enGloss: "Replacing 5 cluttered accessories: close-up build quality, tolerances, and daily tactile joy.",
          cesTrigger: "High-AOV buyers save aesthetic checklists (Saves ×4) and ask for specs/shipping in comments.",
        },
        {
          format: "30s ASMR Unboxing & Field Use",
          zhTitle: "沉浸式开箱实测：海外小众设计装备到底值不值得海淘？",
          enGloss: "Tactile ASMR unboxing + honest pros/cons test: is this boutique Western gear worth importing?",
          cesTrigger: "Balanced pros/cons framing builds instant credibility and triggers purchase-channel DMs.",
        },
      ],
      trap: {
        bad: "Spec-sheet brochures without real desk/outdoor environmental photography look like generic factory listings.",
        fix: "Lead with lifestyle scene composition, tactile ASMR detail clips, and transparent cross-border shipping/voltage notes.",
      },
      roadmapFocus: "Aesthetic scene seeding with 15 design/coffee/EDC micro-KOCs + clear international Shopify / diaspora purchase guidance.",
    },
  };

  static SAMPLE_AUDITS = [
    {
      id: "zooki-uk",
      brand: "Zooki (UK)",
      origin: "United Kingdom",
      nicheId: "wellness",
      nicheLabel: "Wellness & Health",
      title: "Capturing China's Liposomal Oral-Beauty Surge",
      heroWedge: "Marine Collagen & Liposomal Vitamin C Sachets",
      trustAnchor: "Harrods, Selfridges & Boots UK prestige retail proof",
      pdfPath: "audits/RedNote-3Slide-Audit-Zooki-UK.pdf",
      recommendedTier: "Growth Retainer ($2,900/mo)",
      sampleQueriesZh: [
        "脂质体维C 吸收率",
        "液态胶原蛋白 不腥",
        "早C晚胶原 内服公式",
        "英国小众保健品 Harrods",
      ],
      highlightHook: "喝了3年胶原蛋白才懂：为什么普通粉剂，真的不如「脂质体」液态条包？",
    },
    {
      id: "native-pet-usa",
      brand: "Native Pet (USA)",
      origin: "United States",
      nicheId: "pet",
      nicheLabel: "Pet & Lifestyle",
      title: "Winning China's Clean-Label Pet Parents on RedNote",
      heroWedge: "Organic Pumpkin Powder, Probiotic, Bone Broth & Omega Oil",
      trustAnchor: "US vet-formulated minimalist zero-filler ingredient deck",
      pdfPath: "audits/RedNote-3Slide-Audit-NativePet-USA.pdf",
      recommendedTier: "Growth Retainer ($2,900/mo)",
      sampleQueriesZh: [
        "狗狗软便 益生菌推荐",
        "挑食狗 拌粮骨汤粉",
        "宠物南瓜粉 调理肠胃",
        "科学养宠 配料表避雷",
      ],
      highlightHook: "扒完10款宠物益生菌配料表才懂：真正「零填充」的美国兽医配方长这样",
    },
    {
      id: "wanaka-studio-ai",
      brand: "Wanaka Studio (AI)",
      origin: "Global AI SaaS",
      nicheId: "ai-saas",
      nicheLabel: "AI / SaaS",
      title: "Unlocking China's Indie Game & AI Builder Wave",
      heroWedge: "Prompt-to-3D Multiplayer Engine + Synced Visual Editor",
      trustAnchor: "Nov 2026 Product Hunt launch + zero-download browser multiplayer link",
      pdfPath: "audits/RedNote-3Slide-Audit-WanakaStudio-AI.pdf",
      recommendedTier: "Pilot Audit & Launch Kit ($1,500 one-time)",
      sampleQueriesZh: [
        "AI做游戏 无代码工具",
        "一句话生成 3D游戏",
        "独立游戏开发 零基础入门",
        "AI建模 自动绑骨引擎",
      ],
      highlightHook: "不懂一行代码！我用AI 15分钟做了个3D赛车联机游戏，发链接就能和朋友玩",
    },
  ];

  static ALLOWED_AUDIT_NICHES = [
    "Beauty & Skincare",
    "AI / SaaS & Dev Tools",
    "Pet & Lifestyle",
    "Wellness & Supplements",
    "Outdoor / Coffee / Tech Hardware",
    "Other Consumer / B2B Brand",
  ];

  static fixedNow = null;

  static today() {
    const now = StudioData.fixedNow ? new Date(StudioData.fixedNow) : new Date();
    const isoDate = now.toISOString().slice(0, 10);
    const day = now.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
    return {
      date: isoDate,
      day: day,
    };
  }

  static formatUSD(amount) {
    return "$" + Math.round(amount).toLocaleString("en-US");
  }

  static computeRoiModel(nicheId, monthlyLeads, aovUsd) {
    const cfg = StudioData.NICHES[nicheId];
    if (!cfg) {
      return {
        ok: false,
        field: "niche",
        reason: `Unknown niche "${nicheId}". Choose one of: ${Object.keys(StudioData.NICHES).join(", ")}.`,
      };
    }
    const leads = Number(monthlyLeads);
    const aov = Number(aovUsd);
    if (!Number.isFinite(leads) || leads < 20 || leads > 500) {
      return {
        ok: false,
        field: "monthlyLeads",
        reason: "Target monthly qualified leads must be a number between 20 and 500.",
      };
    }
    if (!Number.isFinite(aov) || aov < 25 || aov > 600) {
      return {
        ok: false,
        field: "aovUsd",
        reason: "Product AOV or annual customer value must be between $25 and $600 USD.",
      };
    }

    let tier = StudioData.TIERS[1]; // Growth Retainer default
    let tierReason = "Balances 16–20 native posts/mo, daily Mandarin lead handling, and 15 micro-KOCs/mo to sustain consistent search and discovery inquiries.";
    if (leads <= 60) {
      tier = StudioData.TIERS[0];
      tierReason = "Ideal low-risk validation kit: locks in Blue-V verification, Mandarin keyword positioning, 10 native posts, and 5 initial KOC briefs before committing monthly.";
    } else if (leads >= 240 || (leads >= 180 && aov >= 220)) {
      tier = StudioData.TIERS[2];
      tierReason = "High lead targets benefit from pairing organic KOC trust with Juguang (聚光) paid search capture, Douyin cross-distribution, and a dedicated Slack squad.";
    }

    const kocLow = Math.max(5, Math.round((leads / cfg.kocLeadYield) * 0.85));
    const kocHigh = Math.max(kocLow + 3, Math.round((leads / cfg.kocLeadYield) * 1.15));
    const breakEvenOrders = Math.max(1, Math.ceil(tier.priceUsd / aov));
    const projectedMonthlyOrders = Math.max(1, Math.round(leads * cfg.closeRate));
    const projectedMonthlyRevenueUsd = projectedMonthlyOrders * aov;
    const roasRatio = projectedMonthlyRevenueUsd / tier.priceUsd;
    const paybackNote = roasRatio >= 1
      ? `~${roasRatio.toFixed(1)}x gross fee coverage + compounding search assets`
      : "Builds compounding Mandarin search & KOC assets for Month 2+ scale";

    return {
      ok: true,
      inputs: {
        niche: cfg.id,
        nicheLabel: cfg.label,
        monthlyLeads: Math.round(leads),
        aovUsd: Math.round(aov),
        aovDisplay: StudioData.formatUSD(aov),
      },
      recommendedTier: {
        id: tier.id,
        name: tier.name,
        priceUsd: tier.priceUsd,
        priceDisplay: tier.priceDisplay,
        selectValue: tier.selectValue,
        reason: tierReason,
      },
      kocSeedingRange: `${kocLow}–${kocHigh} / mo`,
      kocNote: cfg.note,
      breakEvenOrders: breakEvenOrders,
      breakEvenDisplay: `${breakEvenOrders} ${breakEvenOrders === 1 ? "order" : "orders"}`,
      breakEvenNote: `Gross revenue break-even for ${StudioData.formatUSD(tier.priceUsd)} at ${StudioData.formatUSD(aov)} AOV`,
      projectedMonthlyOrders: projectedMonthlyOrders,
      projectedOrdersDisplay: `${projectedMonthlyOrders} ${projectedMonthlyOrders === 1 ? "order" : "orders"}`,
      closeRatePct: Math.round(cfg.closeRate * 100),
      convNote: `At ~${Math.round(cfg.closeRate * 100)}% ${cfg.label} lead close rate`,
      projectedMonthlyRevenueUsd: projectedMonthlyRevenueUsd,
      projectedRevenueDisplay: StudioData.formatUSD(projectedMonthlyRevenueUsd),
      grossFeeCoverage: Number(roasRatio.toFixed(2)),
      paybackNote: paybackNote,
    };
  }

  static buildAuditPreview(args) {
    const brandName = String(args?.brandName || "").trim();
    const nicheId = String(args?.niche || "").trim();
    const heroProduct = String(args?.heroProduct || "").trim();
    const marketOrigin = String(args?.marketOrigin || "").trim() || "Global / Western Brand";

    if (brandName.length < 2 || brandName.length > 80) {
      return {
        ok: false,
        field: "brandName",
        reason: "Brand name must be between 2 and 80 characters.",
      };
    }
    const cfg = StudioData.NICHES[nicheId];
    if (!cfg) {
      return {
        ok: false,
        field: "niche",
        reason: `Unknown niche "${nicheId}". Choose one of: ${Object.keys(StudioData.NICHES).join(", ")}.`,
      };
    }
    const matchedSample = StudioData.SAMPLE_AUDITS.find((s) => s.nicheId === nicheId) || StudioData.SAMPLE_AUDITS[0];
    const recTier = StudioData.TIERS.find((t) => t.id === cfg.recommendedTierId) || StudioData.TIERS[1];
    const productLine = heroProduct || `${brandName} Hero Product Line`;

    return {
      ok: true,
      audit: {
        brandName: brandName,
        marketOrigin: marketOrigin,
        nicheId: cfg.id,
        nicheLabel: cfg.label,
        heroProduct: productLine,
        generatedDate: StudioData.today().date,
        slide1: {
          title: "01 / Mandarin Search Demand & Category Whitespace",
          thesis: `${brandName} (${marketOrigin}) enters RedNote's 300M+ MAU search-first ${cfg.label} category by anchoring on ${productLine} with zero-translation native buyer vocabulary.`,
          queries: cfg.searchQueries,
        },
        slide2: {
          title: "02 / Native RedNote CES Hooks & Translation-Trap Fixes",
          cesFormula: "Saves ×4 · Comments ×4 · Shares ×8",
          hooks: cfg.hooks,
          translationTrap: cfg.trap,
        },
        slide3: {
          title: "03 / 30-Day Blue-V & Micro-KOC Pilot Roadmap",
          recommendedTierId: recTier.id,
          recommendedTierName: recTier.name,
          recommendedTierPrice: recTier.priceDisplay,
          roadmapFocus: cfg.roadmapFocus,
          weeks: [
            "Week 1: Overseas Blue-V verification (no WFOE needed) + 30-keyword Mandarin SEO map",
            "Week 2: Launch 10 native RedNote posts testing Slide 2 hook & cover angles",
            "Week 3: Vet & brief micro-KOC seeding wave (5 briefs in Pilot / 15 full ops in Growth)",
            "Week 4: Executive English ROI scorecard (saves, keyword ranks, DMs) & scale decision",
          ],
          referencePdfBrand: matchedSample.brand,
          referencePdfPath: matchedSample.pdfPath,
        },
      },
    };
  }

  static sampleAuditsFor(nicheFilter, baseUrl) {
    const filter = String(nicheFilter || "all").trim().toLowerCase();
    const validFilters = ["all", "wellness", "pet", "ai-saas"];
    if (!validFilters.includes(filter)) {
      return {
        ok: false,
        field: "niche",
        reason: `Unknown filter "${nicheFilter}". Choose one of: ${validFilters.join(", ")}.`,
      };
    }
    const matched = StudioData.SAMPLE_AUDITS.filter((item) => filter === "all" || item.nicheId === filter);
    return {
      ok: true,
      count: matched.length,
      audits: matched.map((item) => ({
        ...item,
        pdfUrl: baseUrl ? new URL(item.pdfPath, baseUrl).href : item.pdfPath,
      })),
    };
  }

  static factsIn(doc, baseUrl) {
    const readText = (id, fallback) => {
      const el = doc?.getElementById?.(id);
      return el && el.textContent ? el.textContent.replace(/\s+/g, " ").trim() : fallback;
    };
    const resolveHref = (selector, fallbackPath) => {
      try {
        const el = doc?.querySelector?.(selector);
        const raw = el?.getAttribute?.("href") || el?.href || fallbackPath;
        return baseUrl ? new URL(raw, baseUrl).href : raw;
      } catch {
        return baseUrl ? new URL(fallbackPath, baseUrl).href : fallbackPath;
      }
    };
    return {
      studioName: "RedBridge Studio",
      offices: "Hong Kong & Shanghai (bilingual team, ex-Xiaohongshu platform insider DNA)",
      contactEmail: StudioData.CONTACT_EMAIL,
      availability: readText("studio-availability", "Accepting 2 new boutique partners this month"),
      platformScale: "300M+ MAU on RedNote (Xiaohongshu)",
      auditTurnaround: "48 hours as a concise 3-slide PDF, zero commitment",
      cesWeighting: "Saves ×4, Comments ×4, Shares ×8",
      blueVPolicy: "No Chinese WFOE or ICP license required; foreign companies verify overseas Blue-V using home-country entity registration.",
      paymentMethods: ["Creem", "Wise", "Wire (SWIFT / ACH)", "Corporate Invoice"],
      companionTools: {
        rednotePulse: {
          name: "RedNote Pulse v1.1.0 (Agentic Edition)",
          kind: "Manifest V3 Chrome Side-Panel Research Agent",
          url: resolveHref("#link-rednote-pulse", "./pulse/index.html"),
          privacyUrl: resolveHref("#link-pulse-privacy", "./pulse/privacy-policy.html"),
        },
        aiStack: {
          name: "2027 Solo Creator & AI Productivity Stack",
          url: resolveHref("#link-ai-stack", "./ai-stack/index.html"),
        },
      },
    };
  }
}
