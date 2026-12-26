// Registers RedBridge Studio's page-local operations with the Open Agentic Web runtime.
// Loaded by agent-manifest.json via "actions.module". Each name listed in
// "actions.agentTools" becomes a model tool named website_<name>.
//
// Imports script.js by the exact URL index.html uses so the assistant and manual UI
// share the single App.page instance and state version counter.
import { App } from "./script.js";

class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.getStudioCatalogAction());
    actions.register(SiteActions.listSampleAuditsAction());
    actions.register(SiteActions.generateRednoteAuditAction());
    actions.register(SiteActions.calculateGtmRoiAction());
    actions.register(SiteActions.selectPilotPackageAction());
    actions.register(SiteActions.submitAuditRequestAction());
  }

  static getStudioCatalogAction() {
    return {
      name: "get_studio_catalog",
      description: "Read RedBridge Studio's live USD pricing tiers, Blue-V verification policy, billing methods, Mandarin search benchmarks, RedNote Pulse companion links, today's date, and current page state (estimator, 3-slide audit preview, draft brief, and state version). Call it before answering studio questions, and again in each turn that needs the current version.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: SiteActions.getStudioCatalog,
    };
  }

  static getStudioCatalog() {
    return App.page.getState();
  }

  static listSampleAuditsAction() {
    return {
      name: "list_sample_audits",
      description: "List RedBridge Studio's 3 real downloadable sample 3-slide RedNote PDF audits (Zooki UK, Native Pet USA, Wanaka Studio AI) with their live URLs, Mandarin queries, and creative hooks. Read-only; changes nothing on the page.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          niche: {
            type: "string",
            enum: ["all", "wellness", "pet", "ai-saas"],
            description: "Optional niche filter: all, wellness, pet, or ai-saas.",
          },
        },
      },
      execute: SiteActions.listSampleAudits,
    };
  }

  static listSampleAudits(args) {
    return App.page.listSampleAudits(args?.niche || "all");
  }

  static generateRednoteAuditAction() {
    return {
      name: "generate_rednote_audit",
      description: "Call it only when the visitor asks to generate or update a live 3-slide RedNote brand audit preview on this page. Updates the visible 3-Slide Audit Preview section with Mandarin search queries, CES-weighted hooks, translation-trap fixes, and a 30-day Blue-V roadmap. Returns the audit and new state version.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["brandName", "niche"],
        properties: {
          brandName: {
            type: "string",
            minLength: 2,
            maxLength: 80,
            description: "Brand or product name the visitor gave.",
          },
          niche: {
            type: "string",
            enum: App.nicheIds(),
            description: "Category niche id from website_get_studio_catalog.",
          },
          heroProduct: {
            type: "string",
            maxLength: 120,
            description: "Optional hero SKU or product wedge.",
          },
          marketOrigin: {
            type: "string",
            maxLength: 60,
            description: "Optional home market such as UK, USA, EU, or Global AI SaaS.",
          },
        },
      },
      execute: SiteActions.generateRednoteAudit,
    };
  }

  static generateRednoteAudit(args) {
    return App.page.generateAuditPreview(args);
  }

  static calculateGtmRoiAction() {
    return {
      name: "calculate_gtm_roi",
      description: "Call it only when the visitor asks to model RedNote ROI, KOC seeding volume, or break-even orders on the interactive estimator. Updates the visible ROI sliders and KPI cards on the page and returns the recommended RedBridge tier, KOC range, projected orders, revenue, and new state version.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["niche", "monthlyLeads", "aovUsd"],
        properties: {
          niche: {
            type: "string",
            enum: App.nicheIds(),
            description: "Category niche id from website_get_studio_catalog.",
          },
          monthlyLeads: {
            type: "integer",
            minimum: 20,
            maximum: 500,
            description: "Target monthly qualified leads or inquiries (20 to 500).",
          },
          aovUsd: {
            type: "integer",
            minimum: 25,
            maximum: 600,
            description: "Product AOV or annual customer value in USD (25 to 600).",
          },
        },
      },
      execute: SiteActions.calculateGtmRoi,
    };
  }

  static calculateGtmRoi(args) {
    return App.page.calculateRoi(args);
  }

  static selectPilotPackageAction() {
    return {
      name: "select_pilot_package",
      description: "Call it only when the visitor asks to select a RedBridge Studio engagement package or pre-fill the audit inquiry draft on the page. Highlights the pricing card and updates the draft form fields without submitting. Returns the updated draft and new state version.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["tierId"],
        properties: {
          tierId: {
            type: "string",
            enum: App.tierIds(),
            description: "Tier id from website_get_studio_catalog: pilot, growth, or full_gtm.",
          },
          brandName: {
            type: "string",
            maxLength: 100,
            description: "Optional brand name to pre-fill in the inquiry form.",
          },
          niche: {
            type: "string",
            enum: App.nicheIds(),
            description: "Optional category niche id to pre-select in the inquiry form.",
          },
          notes: {
            type: "string",
            maxLength: 600,
            description: "Optional GTM notes to pre-fill in the inquiry form.",
          },
        },
      },
      execute: SiteActions.selectPilotPackage,
    };
  }

  static selectPilotPackage(args) {
    return App.page.selectPilotPackage(args);
  }

  static submitAuditRequestAction() {
    return {
      name: "submit_audit_request",
      description: "Finalize and lock the visitor's official 48-hour 3-slide RedNote Audit Request brief and prepare the ready-to-send email dispatch. First ask for brandName, workEmail, brandUrl, niche, and tierId. In the turn you call it, first call website_get_studio_catalog and wait for its result so you pass its current version as expectedVersion. The browser opens a confirmation dialog before running. Refuses a stale expectedVersion or invalid fields.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["brandName", "workEmail", "brandUrl", "niche", "tierId", "expectedVersion"],
        properties: {
          brandName: {
            type: "string",
            minLength: 2,
            maxLength: 100,
            description: "Brand or product name the visitor gave.",
          },
          workEmail: {
            type: "string",
            maxLength: 120,
            description: "Work email address the visitor gave.",
          },
          brandUrl: {
            type: "string",
            maxLength: 200,
            description: "Website, Shopify, or Product Hunt URL the visitor gave.",
          },
          niche: {
            type: "string",
            enum: App.auditNicheValues(),
            description: "Category label matching the audit form options.",
          },
          tierId: {
            type: "string",
            enum: ["unsure", "pilot", "growth", "full_gtm"],
            description: "Preferred tier id: unsure, pilot, growth, or full_gtm.",
          },
          notes: {
            type: "string",
            maxLength: 600,
            description: "Optional China or RedNote GTM goal notes.",
          },
          expectedVersion: {
            type: "integer",
            minimum: 0,
            description: "The latest state version in this turn: from website_get_studio_catalog or a write call made after that read.",
          },
        },
      },
      execute: SiteActions.submitAuditRequest,
    };
  }

  static submitAuditRequest(args) {
    return App.page.submitAuditRequest(args);
  }
}

export const registerActions = SiteActions.registerActions;
