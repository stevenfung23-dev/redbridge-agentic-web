// Main ES module page controller for RedBridge Studio.
// Exports App.page as the single source of truth shared by the page UI,
// site-actions.js (website_* agent tools), and site.js (confirmation dialog).
import { StudioData } from "./studio-data.js";

export class App {
  static page = null;

  static today() {
    return StudioData.today();
  }

  static tierIds() {
    return StudioData.TIERS.map((t) => t.id);
  }

  static nicheIds() {
    return Object.keys(StudioData.NICHES);
  }

  static auditNicheValues() {
    return [...StudioData.ALLOWED_AUDIT_NICHES];
  }

  constructor() {
    this.state = {
      version: 0,
      niche: "beauty",
      leads: 120,
      aov: 95,
      selectedTierId: "growth",
      recommendedTier: StudioData.TIERS[1].selectValue,
      latestRoi: null,
      liveAuditPreview: null,
      auditDraft: {
        brandName: "",
        workEmail: "",
        brandUrl: "",
        niche: "Beauty & Skincare",
        tierId: "unsure",
        tierLabel: StudioData.TIER_SELECT_MAP.unsure,
        notes: "",
      },
      latestBriefText: "",
      latestMailtoHref: "",
      latestSubmittedBrief: null,
      submissionCount: 0,
    };

    this.dom = this.queryDom();
    this.bindEvents();
    this.initializeState();
  }

  queryDom() {
    return {
      navToggle: document.getElementById("navToggle"),
      mobileDrawer: document.getElementById("mobileDrawer"),

      // Pricing cards
      tierCards: {
        pilot: document.getElementById("tier-card-pilot"),
        growth: document.getElementById("tier-card-growth"),
        full_gtm: document.getElementById("tier-card-full_gtm"),
      },
      selectTierBtns: document.querySelectorAll(".select-tier-btn"),

      // Estimator
      nicheButtons: document.querySelectorAll(".niche-btn"),
      leadsSlider: document.getElementById("leadsSlider"),
      aovSlider: document.getElementById("aovSlider"),
      leadsValue: document.getElementById("leadsValue"),
      aovValue: document.getElementById("aovValue"),
      recTierName: document.getElementById("recTierName"),
      recTierPrice: document.getElementById("recTierPrice"),
      recTierReason: document.getElementById("recTierReason"),
      estKoc: document.getElementById("estKoc"),
      estKocNote: document.getElementById("estKocNote"),
      estBreakeven: document.getElementById("estBreakeven"),
      estBreakevenNote: document.getElementById("estBreakevenNote"),
      estOrders: document.getElementById("estOrders"),
      estConvNote: document.getElementById("estConvNote"),
      estRevenue: document.getElementById("estRevenue"),
      estPaybackNote: document.getElementById("estPaybackNote"),
      applyEstimatorBtn: document.getElementById("applyEstimatorBtn"),

      // Live 3-Slide Audit Preview Studio
      auditStudioBadge: document.getElementById("auditStudioBadge"),
      auditStudioBrandHeading: document.getElementById("auditStudioBrandHeading"),
      auditStudioMeta: document.getElementById("auditStudioMeta"),
      slide1Thesis: document.getElementById("slide1Thesis"),
      slide1Queries: document.getElementById("slide1Queries"),
      slide2Hooks: document.getElementById("slide2Hooks"),
      slide2TrapBad: document.getElementById("slide2TrapBad"),
      slide2TrapFix: document.getElementById("slide2TrapFix"),
      slide3Tier: document.getElementById("slide3Tier"),
      slide3Weeks: document.getElementById("slide3Weeks"),
      slide3PdfLink: document.getElementById("slide3PdfLink"),
      previewPresetBtns: document.querySelectorAll(".preview-preset-btn"),
      previewForm: document.getElementById("quickAuditPreviewForm"),
      previewBrandInput: document.getElementById("previewBrandInput"),
      previewNicheSelect: document.getElementById("previewNicheSelect"),
      previewHeroInput: document.getElementById("previewHeroInput"),
      previewFormStatus: document.getElementById("previewFormStatus"),

      // Audit Request Form & Brief Output
      auditForm: document.getElementById("auditForm"),
      brandNameInput: document.getElementById("brandName"),
      workEmailInput: document.getElementById("workEmail"),
      brandUrlInput: document.getElementById("brandUrl"),
      auditNicheSelect: document.getElementById("auditNiche"),
      tierInterestSelect: document.getElementById("tierInterest"),
      auditNotesInput: document.getElementById("auditNotes"),
      brandNameError: document.getElementById("brandNameError"),
      workEmailError: document.getElementById("workEmailError"),
      brandUrlError: document.getElementById("brandUrlError"),
      formStatus: document.getElementById("formStatus"),
      briefOutput: document.getElementById("briefOutput"),
      briefStateBadge: document.getElementById("briefStateBadge"),
      copyBriefBtn: document.getElementById("copyBriefBtn"),
      mailtoBriefBtn: document.getElementById("mailtoBriefBtn"),
      resetAuditBtn: document.getElementById("resetAuditBtn"),

      // Open Agentic Web Zero-Key Preview Inspector
      inspectorBtns: document.querySelectorAll(".inspector-action-btn"),
      inspectorReceipt: document.getElementById("inspectorReceipt"),
      inspectorReceiptMeta: document.getElementById("inspectorReceiptMeta"),
    };
  }

  pageBaseUrl() {
    try {
      return new URL("./", document.URL).href;
    } catch {
      return "";
    }
  }

  initializeState() {
    // Compute initial ROI and default 3-slide preview without incrementing version from 0.
    const roi = StudioData.computeRoiModel(this.state.niche, this.state.leads, this.state.aov);
    if (roi.ok) {
      this.state.latestRoi = roi;
      this.state.recommendedTier = roi.recommendedTier.selectValue;
      this.renderRoi(roi);
    }
    const preview = StudioData.buildAuditPreview({
      brandName: "Zooki",
      niche: "wellness",
      heroProduct: "Marine Collagen & Liposomal Vitamin C Sachets",
      marketOrigin: "United Kingdom",
    });
    if (preview.ok) {
      this.state.liveAuditPreview = preview.audit;
      this.renderAuditPreview(preview.audit, "Sample Preview");
    }
    this.highlightTierCard(this.state.selectedTierId);
    this.renderSampleBrief();
  }

  /* -------------------------------------------------
     Shared State Reader & Public Operations (App.page)
  ------------------------------------------------- */

  getState() {
    const base = this.pageBaseUrl();
    return structuredClone({
      today: StudioData.today(),
      version: this.state.version,
      studio: StudioData.factsIn(document, base),
      tiers: StudioData.TIERS,
      niches: Object.values(StudioData.NICHES).map((n) => ({
        id: n.id,
        label: n.label,
        selectValue: n.selectValue,
        kocLeadYield: n.kocLeadYield,
        closeRatePct: Math.round(n.closeRate * 100),
        note: n.note,
        recommendedTierId: n.recommendedTierId,
        searchQueries: n.searchQueries,
        translationTrap: n.trap,
      })),
      estimator: this.state.latestRoi,
      selectedTierId: this.state.selectedTierId,
      liveAuditPreview: this.state.liveAuditPreview,
      auditDraft: this.readDraftFromDom(),
      latestSubmittedBrief: this.state.latestSubmittedBrief,
    });
  }

  listSampleAudits(nicheFilter = "all") {
    return StudioData.sampleAuditsFor(nicheFilter, this.pageBaseUrl());
  }

  calculateRoi(args) {
    const result = StudioData.computeRoiModel(args?.niche, args?.monthlyLeads, args?.aovUsd);
    if (!result.ok) {
      return result;
    }
    this.state.niche = result.inputs.niche;
    this.state.leads = result.inputs.monthlyLeads;
    this.state.aov = result.inputs.aovUsd;
    this.state.latestRoi = result;
    this.state.recommendedTier = result.recommendedTier.selectValue;
    this.state.version += 1;
    this.renderRoi(result);
    return {
      ...structuredClone(result),
      version: this.state.version,
    };
  }

  generateAuditPreview(args) {
    const built = StudioData.buildAuditPreview(args);
    if (!built.ok) {
      return built;
    }
    this.state.liveAuditPreview = built.audit;
    this.state.version += 1;
    this.renderAuditPreview(built.audit, `Live Audit · v${this.state.version}`);
    if (this.dom.previewFormStatus) {
      this.dom.previewFormStatus.textContent = `Updated 3-slide preview for ${built.audit.brandName} (${built.audit.nicheLabel}).`;
    }
    return {
      ok: true,
      version: this.state.version,
      audit: structuredClone(built.audit),
    };
  }

  selectPilotPackage(args) {
    const tierId = String(args?.tierId || "").trim();
    const tier = StudioData.TIERS.find((t) => t.id === tierId);
    if (!tier) {
      return {
        ok: false,
        field: "tierId",
        reason: `Unknown tier "${tierId}". Choose one of: pilot, growth, full_gtm.`,
      };
    }

    let nicheSelectValue = null;
    if (args?.niche !== undefined && args?.niche !== "") {
      const rawNiche = String(args.niche).trim();
      if (StudioData.NICHES[rawNiche]) {
        nicheSelectValue = StudioData.NICHES[rawNiche].selectValue;
      } else if (StudioData.ALLOWED_AUDIT_NICHES.includes(rawNiche)) {
        nicheSelectValue = rawNiche;
      } else {
        return {
          ok: false,
          field: "niche",
          reason: `Unknown category "${rawNiche}". Choose a supported RedBridge Studio niche.`,
        };
      }
    }

    if (args?.brandName !== undefined && String(args.brandName).trim().length > 100) {
      return {
        ok: false,
        field: "brandName",
        reason: "Brand name must be 100 characters or fewer.",
      };
    }

    if (args?.notes !== undefined && String(args.notes).trim().length > 600) {
      return {
        ok: false,
        field: "notes",
        reason: "Notes must be 600 characters or fewer.",
      };
    }

    this.state.selectedTierId = tier.id;
    this.state.auditDraft.tierId = tier.id;
    this.state.auditDraft.tierLabel = tier.selectValue;
    if (this.dom.tierInterestSelect) {
      this.dom.tierInterestSelect.value = tier.selectValue;
    }
    if (nicheSelectValue) {
      this.state.auditDraft.niche = nicheSelectValue;
      if (this.dom.auditNicheSelect) {
        this.dom.auditNicheSelect.value = nicheSelectValue;
      }
    }
    if (args?.brandName && String(args.brandName).trim()) {
      const trimmedBrand = String(args.brandName).trim();
      this.state.auditDraft.brandName = trimmedBrand;
      if (this.dom.brandNameInput) {
        this.dom.brandNameInput.value = trimmedBrand;
      }
    }
    if (args?.notes && String(args.notes).trim()) {
      const trimmedNotes = String(args.notes).trim();
      this.state.auditDraft.notes = trimmedNotes;
      if (this.dom.auditNotesInput) {
        this.dom.auditNotesInput.value = trimmedNotes;
      }
    }

    this.highlightTierCard(tier.id);
    this.state.version += 1;

    return {
      ok: true,
      version: this.state.version,
      selectedTier: structuredClone(tier),
      draft: this.readDraftFromDom(),
    };
  }

  /* Read-only check called before confirmation dialog and before submitAuditRequest writes. */
  checkAuditRequest(args) {
    const brandVal = String(args?.brandName || "").trim();
    const emailVal = String(args?.workEmail || "").trim();
    const urlRaw = String(args?.brandUrl || "").trim();
    const nicheVal = String(args?.niche || "").trim();
    const tierId = String(args?.tierId || "unsure").trim();
    const notesVal = String(args?.notes || "").trim();

    if (args?.expectedVersion !== undefined) {
      const expected = Number(args.expectedVersion);
      if (!Number.isInteger(expected) || expected !== this.state.version) {
        return {
          ok: false,
          field: "expectedVersion",
          reason: `Page state changed (expected version ${args.expectedVersion}, current version is ${this.state.version}). Read the studio state again and retry.`,
        };
      }
    }

    const errors = {};
    if (brandVal.length < 2 || brandVal.length > 100) {
      errors.brandName = "Please enter your brand or product name (2–100 characters).";
    }
    if (!App.isValidEmail(emailVal) || emailVal.length > 120) {
      errors.workEmail = "Please enter a valid work email address.";
    }
    if (!App.isValidUrl(urlRaw) || urlRaw.length > 200) {
      errors.brandUrl = "Please enter a valid website or product URL (e.g. https://yourbrand.com).";
    }

    let resolvedNiche = nicheVal;
    if (StudioData.NICHES[nicheVal]) {
      resolvedNiche = StudioData.NICHES[nicheVal].selectValue;
    }
    if (!StudioData.ALLOWED_AUDIT_NICHES.includes(resolvedNiche)) {
      errors.niche = `Please choose a valid category: ${StudioData.ALLOWED_AUDIT_NICHES.join(", ")}.`;
    }

    const tierLabel = StudioData.TIER_SELECT_MAP[tierId];
    if (!tierLabel) {
      errors.tierId = "Please choose a valid engagement tier (unsure, pilot, growth, or full_gtm).";
    }

    if (notesVal.length > 600) {
      errors.notes = "Notes must be 600 characters or fewer.";
    }

    const errorFields = Object.keys(errors);
    if (errorFields.length) {
      return {
        ok: false,
        field: errorFields[0],
        reason: Object.values(errors).join(" "),
        errors: errors,
      };
    }

    return {
      ok: true,
      normalized: {
        brandName: brandVal,
        workEmail: emailVal,
        brandUrl: App.normalizeUrl(urlRaw),
        niche: resolvedNiche,
        tierId: tierId,
        tierLabel: tierLabel,
        notes: notesVal,
      },
      version: this.state.version,
    };
  }

  submitAuditRequest(args) {
    const check = this.checkAuditRequest(args);
    if (!check.ok) {
      return check;
    }

    const data = check.normalized;
    this.clearAuditValidationErrors();

    // Sync visible form controls without moving focus or clearing unrelated fields.
    if (this.dom.brandNameInput) this.dom.brandNameInput.value = data.brandName;
    if (this.dom.workEmailInput) this.dom.workEmailInput.value = data.workEmail;
    if (this.dom.brandUrlInput) this.dom.brandUrlInput.value = data.brandUrl;
    if (this.dom.auditNicheSelect) this.dom.auditNicheSelect.value = data.niche;
    if (this.dom.tierInterestSelect) this.dom.tierInterestSelect.value = data.tierLabel;
    if (this.dom.auditNotesInput) this.dom.auditNotesInput.value = data.notes;
    if (data.tierId !== "unsure") {
      this.state.selectedTierId = data.tierId;
      this.highlightTierCard(data.tierId);
    }

    this.state.submissionCount += 1;
    const todayIso = StudioData.today().date.replace(/-/g, "");
    const referenceId = `RB-${todayIso}-${String(this.state.submissionCount).padStart(3, "0")}`;

    const briefData = {
      referenceId: referenceId,
      brandName: data.brandName,
      workEmail: data.workEmail,
      brandUrl: data.brandUrl,
      niche: data.niche,
      tier: data.tierLabel,
      notes: data.notes,
    };

    this.renderBrief(briefData, true);
    this.state.version += 1;
    this.state.latestSubmittedBrief = {
      referenceId: referenceId,
      submittedDate: StudioData.today().date,
      ...data,
      mailtoUrl: this.state.latestMailtoHref,
    };

    if (this.dom.formStatus) {
      this.dom.formStatus.classList?.remove("error");
      this.dom.formStatus.textContent = `Brief ${referenceId} finalized. Copy it to your clipboard or click "Send via Email App" to dispatch to ${StudioData.CONTACT_EMAIL}.`;
    }

    return {
      ok: true,
      referenceId: referenceId,
      version: this.state.version,
      request: structuredClone(data),
      briefText: this.state.latestBriefText,
      mailtoUrl: this.state.latestMailtoHref,
      contactEmail: StudioData.CONTACT_EMAIL,
    };
  }

  /* -------------------------------------------------
     DOM Render Helpers (Zero innerHTML)
  ------------------------------------------------- */

  highlightTierCard(tierId) {
    for (const [id, card] of Object.entries(this.dom.tierCards)) {
      if (!card) continue;
      if (id === tierId) {
        card.classList?.add("tier-selected");
        card.setAttribute("data-selected", "true");
      } else {
        card.classList?.remove("tier-selected");
        card.removeAttribute("data-selected");
      }
    }
  }

  renderRoi(model) {
    const d = this.dom;
    if (d.nicheButtons) {
      for (const btn of d.nicheButtons) {
        const isMatch = btn.getAttribute("data-niche") === model.inputs.niche;
        btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
      }
    }
    if (d.leadsSlider) d.leadsSlider.value = String(model.inputs.monthlyLeads);
    if (d.aovSlider) d.aovSlider.value = String(model.inputs.aovUsd);
    if (d.leadsValue) d.leadsValue.textContent = `${model.inputs.monthlyLeads} / mo`;
    if (d.aovValue) d.aovValue.textContent = model.inputs.aovDisplay;
    if (d.recTierName) d.recTierName.textContent = model.recommendedTier.name;
    if (d.recTierPrice) d.recTierPrice.textContent = model.recommendedTier.priceDisplay;
    if (d.recTierReason) d.recTierReason.textContent = model.recommendedTier.reason;
    if (d.estKoc) d.estKoc.textContent = model.kocSeedingRange;
    if (d.estKocNote) d.estKocNote.textContent = model.kocNote;
    if (d.estBreakeven) d.estBreakeven.textContent = model.breakEvenDisplay;
    if (d.estBreakevenNote) d.estBreakevenNote.textContent = model.breakEvenNote;
    if (d.estOrders) d.estOrders.textContent = model.projectedOrdersDisplay;
    if (d.estConvNote) d.estConvNote.textContent = model.convNote;
    if (d.estRevenue) d.estRevenue.textContent = model.projectedRevenueDisplay;
    if (d.estPaybackNote) d.estPaybackNote.textContent = model.paybackNote;
  }

  renderAuditPreview(audit, badgeText) {
    const d = this.dom;
    if (d.auditStudioBadge) d.auditStudioBadge.textContent = badgeText;
    if (d.auditStudioBrandHeading) {
      d.auditStudioBrandHeading.textContent = `${audit.brandName} · ${audit.nicheLabel}`;
    }
    if (d.auditStudioMeta) {
      d.auditStudioMeta.textContent = `${audit.marketOrigin} · Hero Wedge: ${audit.heroProduct}`;
    }
    if (d.slide1Thesis) {
      d.slide1Thesis.textContent = audit.slide1.thesis;
    }
    if (d.slide1Queries) {
      d.slide1Queries.textContent = "";
      for (const q of audit.slide1.queries) {
        const li = document.createElement("li");
        const zh = document.createElement("strong");
        zh.textContent = q.zh;
        const en = document.createElement("span");
        en.textContent = q.en;
        li.append(zh, en);
        d.slide1Queries.append(li);
      }
    }
    if (d.slide2Hooks) {
      d.slide2Hooks.textContent = "";
      for (const hook of audit.slide2.hooks) {
        const box = document.createElement("div");
        box.className = "audit-hook-box";
        const fmt = document.createElement("span");
        fmt.className = "audit-hook-format";
        fmt.textContent = hook.format;
        const zh = document.createElement("p");
        zh.className = "audit-hook-zh";
        zh.textContent = hook.zhTitle;
        const en = document.createElement("p");
        en.className = "audit-hook-en";
        en.textContent = `${hook.enGloss} — ${hook.cesTrigger}`;
        box.append(fmt, zh, en);
        d.slide2Hooks.append(box);
      }
    }
    if (d.slide2TrapBad) d.slide2TrapBad.textContent = audit.slide2.translationTrap.bad;
    if (d.slide2TrapFix) d.slide2TrapFix.textContent = audit.slide2.translationTrap.fix;
    if (d.slide3Tier) {
      d.slide3Tier.textContent = `${audit.slide3.recommendedTierName} (${audit.slide3.recommendedTierPrice})`;
    }
    if (d.slide3Weeks) {
      d.slide3Weeks.textContent = "";
      for (const week of audit.slide3.weeks) {
        const li = document.createElement("li");
        li.textContent = week;
        d.slide3Weeks.append(li);
      }
    }
    if (d.slide3PdfLink) {
      d.slide3PdfLink.setAttribute("href", audit.slide3.referencePdfPath);
      d.slide3PdfLink.textContent = `Open Related PDF Benchmark (${audit.slide3.referencePdfBrand}) →`;
    }
  }

  readDraftFromDom() {
    const tierValue = this.dom.tierInterestSelect?.value || this.state.auditDraft.tierLabel;
    let tierId = "unsure";
    for (const [key, label] of Object.entries(StudioData.TIER_SELECT_MAP)) {
      if (label === tierValue) {
        tierId = key;
        break;
      }
    }
    const brand = (this.dom.brandNameInput?.value || this.state.auditDraft.brandName || "").trim();
    const email = (this.dom.workEmailInput?.value || this.state.auditDraft.workEmail || "").trim();
    const url = (this.dom.brandUrlInput?.value || this.state.auditDraft.brandUrl || "").trim();
    const notes = (this.dom.auditNotesInput?.value || this.state.auditDraft.notes || "").trim();
    return {
      brandName: brand || null,
      workEmail: email || null,
      brandUrl: url || null,
      niche: this.dom.auditNicheSelect?.value || this.state.auditDraft.niche,
      tierId: tierId,
      tierLabel: tierValue,
      notes: notes || null,
    };
  }

  buildBriefText(data) {
    const today = StudioData.today().date;
    const lines = [
      "REDBRIDGE STUDIO — FREE 3-SLIDE REDNOTE AUDIT REQUEST",
      "=====================================================",
      ...(data.referenceId ? [`Reference ID:    ${data.referenceId}`] : []),
      `Date:            ${today}`,
      `Brand / Product: ${data.brandName}`,
      `Work Email:      ${data.workEmail}`,
      `Website / URL:   ${data.brandUrl}`,
      `Category / Niche: ${data.niche}`,
      `Preferred Tier:  ${data.tier}`,
      "",
      "REQUESTED 3-SLIDE DELIVERABLES (48-HOUR TURNAROUND):",
      "  [1] Live Mandarin search demand & daigou/competitor footprint",
      "  [2] 2 native RedNote cover & hook rewrites (CES-optimized)",
      "  [3] 30-day Blue-V cross-border & micro-KOC roadmap",
      "",
      "BRAND GOALS / CONTEXT:",
      `  ${data.notes ? data.notes : "Evaluate organic RedNote search demand and fastest low-risk China entry path."}`,
      "",
      "Submitted via RedBridge Studio (HK / Shanghai)",
    ];
    return lines.join("\n");
  }

  renderBrief(data, isCustom) {
    this.state.latestBriefText = this.buildBriefText(data);
    if (this.dom.briefOutput) {
      this.dom.briefOutput.textContent = this.state.latestBriefText;
    }

    const subject = `Free 3-Slide RedNote Audit Request — ${data.brandName}`;
    this.state.latestMailtoHref = `mailto:${StudioData.CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(this.state.latestBriefText)}`;
    if (this.dom.mailtoBriefBtn) {
      this.dom.mailtoBriefBtn.setAttribute("href", this.state.latestMailtoHref);
    }
    if (this.dom.briefStateBadge) {
      if (isCustom) {
        this.dom.briefStateBadge.textContent = data.referenceId ? `Confirmed · ${data.referenceId}` : "Ready to Send";
        this.dom.briefStateBadge.classList?.add("ready");
      } else {
        this.dom.briefStateBadge.textContent = "Sample Preview";
        this.dom.briefStateBadge.classList?.remove("ready");
      }
    }
  }

  renderSampleBrief() {
    this.renderBrief({
      brandName: "NordicBotanicals (Sample)",
      workEmail: "founder@nordicbotanicals.com",
      brandUrl: "https://nordicbotanicals.com",
      niche: "Beauty & Skincare",
      tier: "Growth Retainer ($2,900/mo)",
      notes: "Targeting ~120 monthly leads at $95 AOV. Curious if Chinese buyers already search our ingredient category on RedNote.",
    }, false);
  }

  setFieldError(inputEl, errorEl, hasError, customMessage) {
    if (!inputEl || !errorEl) return;
    if (hasError) {
      inputEl.classList?.add("invalid");
      inputEl.setAttribute("aria-invalid", "true");
      if (customMessage) errorEl.textContent = customMessage;
      errorEl.classList?.add("visible");
    } else {
      inputEl.classList?.remove("invalid");
      inputEl.removeAttribute("aria-invalid");
      errorEl.classList?.remove("visible");
    }
  }

  clearAuditValidationErrors() {
    this.setFieldError(this.dom.brandNameInput, this.dom.brandNameError, false);
    this.setFieldError(this.dom.workEmailInput, this.dom.workEmailError, false);
    this.setFieldError(this.dom.brandUrlInput, this.dom.brandUrlError, false);
  }

  /* -------------------------------------------------
     Manual UI Event Handlers
  ------------------------------------------------- */

  bindEvents() {
    const d = this.dom;

    if (d.navToggle && d.mobileDrawer) {
      d.navToggle.addEventListener("click", () => {
        const isOpen = d.mobileDrawer.classList.toggle("open");
        d.navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
      for (const link of d.mobileDrawer.querySelectorAll("a")) {
        link.addEventListener("click", () => {
          d.mobileDrawer.classList.remove("open");
          d.navToggle.setAttribute("aria-expanded", "false");
        });
      }
    }

    // ROI Estimator controls -> call shared calculateRoi()
    if (d.nicheButtons) {
      for (const btn of d.nicheButtons) {
        btn.addEventListener("click", (event) => {
          const niche = event.currentTarget.getAttribute("data-niche") || "beauty";
          this.calculateRoi({ niche, monthlyLeads: this.state.leads, aovUsd: this.state.aov });
        });
      }
    }
    if (d.leadsSlider) {
      d.leadsSlider.addEventListener("input", () => {
        const leads = parseInt(d.leadsSlider.value, 10) || 120;
        this.calculateRoi({ niche: this.state.niche, monthlyLeads: leads, aovUsd: this.state.aov });
      });
    }
    if (d.aovSlider) {
      d.aovSlider.addEventListener("input", () => {
        const aov = parseInt(d.aovSlider.value, 10) || 95;
        this.calculateRoi({ niche: this.state.niche, monthlyLeads: this.state.leads, aovUsd: aov });
      });
    }

    // Pricing card CTAs -> call shared selectPilotPackage()
    if (d.selectTierBtns) {
      for (const btn of d.selectTierBtns) {
        btn.addEventListener("click", (event) => {
          const tierId = event.currentTarget.getAttribute("data-tier-id");
          if (tierId) {
            this.selectPilotPackage({ tierId });
          }
          setTimeout(() => {
            d.brandNameInput?.focus?.();
          }, 350);
        });
      }
    }

    // Estimator -> Pre-fill Audit Form via shared selectPilotPackage()
    if (d.applyEstimatorBtn) {
      d.applyEstimatorBtn.addEventListener("click", () => {
        const cfg = StudioData.NICHES[this.state.niche] || StudioData.NICHES.beauty;
        const tierId = this.state.latestRoi?.recommendedTier?.id || "growth";
        this.selectPilotPackage({
          tierId,
          niche: cfg.id,
          notes: `Estimator targets: ~${this.state.leads} qualified leads/mo at ${StudioData.formatUSD(this.state.aov)} AOV (${cfg.label}). Interested in ${this.state.recommendedTier} & verifying live RedNote search demand.`,
        });
        const auditSection = document.getElementById("audit");
        auditSection?.scrollIntoView?.({ behavior: "smooth" });
        setTimeout(() => {
          d.brandNameInput?.focus?.();
        }, 400);
      });
    }

    // Live 3-Slide Audit Preview Studio controls -> call shared generateAuditPreview()
    if (d.previewPresetBtns) {
      for (const btn of d.previewPresetBtns) {
        btn.addEventListener("click", (event) => {
          const el = event.currentTarget;
          this.generateAuditPreview({
            brandName: el.getAttribute("data-brand") || "Zooki",
            niche: el.getAttribute("data-niche") || "wellness",
            heroProduct: el.getAttribute("data-hero") || "",
            marketOrigin: el.getAttribute("data-origin") || "",
          });
        });
      }
    }
    if (d.previewForm) {
      d.previewForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const res = this.generateAuditPreview({
          brandName: d.previewBrandInput?.value || "",
          niche: d.previewNicheSelect?.value || "beauty",
          heroProduct: d.previewHeroInput?.value || "",
        });
        if (!res.ok && d.previewFormStatus) {
          d.previewFormStatus.textContent = res.reason;
          d.previewBrandInput?.focus?.();
        }
      });
    }

    // Audit Request Form validation (blur validation + clear on input + submit via shared submitAuditRequest)
    if (d.brandNameInput) {
      d.brandNameInput.addEventListener("blur", () => {
        const v = d.brandNameInput.value.trim();
        if (v.length > 0 && v.length < 2) {
          this.setFieldError(d.brandNameInput, d.brandNameError, true);
        }
      });
      d.brandNameInput.addEventListener("input", () => {
        if (d.brandNameInput.value.trim().length >= 2) {
          this.setFieldError(d.brandNameInput, d.brandNameError, false);
        }
      });
    }
    if (d.workEmailInput) {
      d.workEmailInput.addEventListener("blur", () => {
        const v = d.workEmailInput.value.trim();
        if (v.length > 0 && !App.isValidEmail(v)) {
          this.setFieldError(d.workEmailInput, d.workEmailError, true);
        }
      });
      d.workEmailInput.addEventListener("input", () => {
        if (App.isValidEmail(d.workEmailInput.value)) {
          this.setFieldError(d.workEmailInput, d.workEmailError, false);
        }
      });
    }
    if (d.brandUrlInput) {
      d.brandUrlInput.addEventListener("blur", () => {
        const v = d.brandUrlInput.value.trim();
        if (v.length > 0 && !App.isValidUrl(v)) {
          this.setFieldError(d.brandUrlInput, d.brandUrlError, true);
        }
      });
      d.brandUrlInput.addEventListener("input", () => {
        if (App.isValidUrl(d.brandUrlInput.value)) {
          this.setFieldError(d.brandUrlInput, d.brandUrlError, false);
        }
      });
    }

    if (d.auditForm) {
      d.auditForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const draft = this.readDraftFromDom();
        const result = this.submitAuditRequest({
          brandName: draft.brandName,
          workEmail: draft.workEmail,
          brandUrl: draft.brandUrl,
          niche: draft.niche,
          tierId: draft.tierId,
          notes: draft.notes,
          expectedVersion: this.state.version,
        });
        if (!result.ok) {
          const errs = result.errors || {};
          this.setFieldError(d.brandNameInput, d.brandNameError, Boolean(errs.brandName), errs.brandName);
          this.setFieldError(d.workEmailInput, d.workEmailError, Boolean(errs.workEmail), errs.workEmail);
          this.setFieldError(d.brandUrlInput, d.brandUrlError, Boolean(errs.brandUrl), errs.brandUrl);
          if (d.formStatus) {
            d.formStatus.textContent = "Please fix the highlighted fields above to generate your custom audit brief.";
            d.formStatus.classList.add("error");
          }
          if (errs.brandName) d.brandNameInput?.focus?.();
          else if (errs.workEmail) d.workEmailInput?.focus?.();
          else if (errs.brandUrl) d.brandUrlInput?.focus?.();
        }
      });
    }

    if (d.resetAuditBtn) {
      d.resetAuditBtn.addEventListener("click", () => {
        d.auditForm?.reset?.();
        this.clearAuditValidationErrors();
        if (d.formStatus) {
          d.formStatus.textContent = "";
          d.formStatus.classList.remove("error");
        }
        this.renderSampleBrief();
      });
    }

    if (d.copyBriefBtn) {
      d.copyBriefBtn.addEventListener("click", () => {
        const originalLabel = d.copyBriefBtn.textContent;
        const markCopied = () => {
          d.copyBriefBtn.textContent = "Copied to Clipboard";
          setTimeout(() => {
            d.copyBriefBtn.textContent = originalLabel;
          }, 2200);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(this.state.latestBriefText).then(markCopied, () => {
            if (App.fallbackCopy(this.state.latestBriefText)) markCopied();
          });
        } else if (App.fallbackCopy(this.state.latestBriefText)) {
          markCopied();
        }
      });
    }

    // Zero-Key Quick Preview buttons in the Protocol Inspector
    if (d.inspectorBtns) {
      for (const btn of d.inspectorBtns) {
        btn.addEventListener("click", (event) => {
          const action = event.currentTarget.getAttribute("data-inspector-action");
          this.runInspectorPreview(action);
        });
      }
    }
  }

  runInspectorPreview(actionKey) {
    let toolName = "";
    let args = {};
    let receipt = null;

    if (actionKey === "audit-zooki") {
      toolName = "website_generate_rednote_audit";
      args = {
        brandName: "Zooki",
        niche: "wellness",
        heroProduct: "Marine Collagen & Liposomal Vitamin C Sachets",
        marketOrigin: "United Kingdom",
      };
      receipt = this.generateAuditPreview(args);
    } else if (actionKey === "audit-wanaka") {
      toolName = "website_generate_rednote_audit";
      args = {
        brandName: "Wanaka Studio",
        niche: "ai-saas",
        heroProduct: "Prompt-to-3D Multiplayer Game Engine",
        marketOrigin: "Global AI SaaS",
      };
      receipt = this.generateAuditPreview(args);
    } else if (actionKey === "roi-ai-scale") {
      toolName = "website_calculate_gtm_roi";
      args = { niche: "ai-saas", monthlyLeads: 240, aovUsd: 220 };
      receipt = this.calculateRoi(args);
    } else if (actionKey === "select-growth") {
      toolName = "website_select_pilot_package";
      args = {
        tierId: "growth",
        brandName: "Native Pet",
        niche: "pet",
        notes: "Seed 15 clean-label dog/cat parent micro-KOCs per month on RedNote.",
      };
      receipt = this.selectPilotPackage(args);
    } else if (actionKey === "list-pdfs") {
      toolName = "website_list_sample_audits";
      args = { niche: "all" };
      receipt = this.listSampleAudits("all");
    } else {
      return;
    }

    if (this.dom.inspectorReceiptMeta) {
      this.dom.inspectorReceiptMeta.textContent = `Executed ${toolName} · state version v${this.state.version}`;
    }
    if (this.dom.inspectorReceipt) {
      this.dom.inspectorReceipt.textContent = JSON.stringify({
        tool: toolName,
        arguments: args,
        status: "succeeded",
        result: receipt,
      }, null, 2);
    }
  }

  /* -------------------------------------------------
     Static Validation & Clipboard Helpers
  ------------------------------------------------- */

  static normalizeUrl(raw) {
    const trimmed = String(raw || "").trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  }

  static isValidUrl(raw) {
    const candidate = App.normalizeUrl(raw);
    if (!candidate) return false;
    try {
      const parsed = new URL(candidate);
      return (parsed.protocol === "http:" || parsed.protocol === "https:")
        && parsed.hostname.includes(".")
        && parsed.hostname.length >= 4;
    } catch {
      return false;
    }
  }

  static isValidEmail(raw) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(raw || "").trim());
  }

  static fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    document.body.removeChild(area);
    return copied;
  }
}

if (typeof document !== "undefined") {
  App.page = new App();
}
