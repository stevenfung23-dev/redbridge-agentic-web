// Public read-only actions RedBridge Studio shares with other Open Agentic Web sites
// through its action bridge (bridge/agent-manifest.json).
// Exposes ONLY public facts shown on the public site: studio pricing tiers, Mandarin
// category benchmarks, studio facts, and downloadable sample 3-slide audit PDF links.
import { StudioData } from "../studio-data.js";
import { trustedHtml } from "../runtime/trusted-types.js";

class BridgeActions {
  // Both shared actions return only public facts already shown on index.html.
  static EVERY_SITE = ["*"];

  static PAGE = new URL("../index.html", import.meta.url).href;

  static registerActions(actions) {
    actions.register(BridgeActions.getStudioCatalogAction());
    actions.register(BridgeActions.listSampleAuditsAction());
  }

  static getStudioCatalogAction() {
    return {
      name: "get_studio_catalog",
      description: "Read RedBridge Studio's public USD pricing tiers, Blue-V verification policy, billing methods, Mandarin search benchmarks, RedNote Pulse companion links, and today's date. Read-only; changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: BridgeActions.getStudioCatalog,
    };
  }

  static async getStudioCatalog() {
    const page = await BridgeActions.readPage(BridgeActions.PAGE);
    return {
      today: StudioData.today(),
      studio: StudioData.factsIn(page, BridgeActions.PAGE),
      tiers: structuredClone(StudioData.TIERS),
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
    };
  }

  static listSampleAuditsAction() {
    return {
      name: "list_sample_audits",
      description: "List RedBridge Studio's 3 public sample 3-slide RedNote PDF audits (Zooki UK, Native Pet USA, Wanaka Studio AI) with their public URLs, Mandarin queries, and creative hooks. Read-only.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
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
      execute: BridgeActions.listSampleAudits,
    };
  }

  static listSampleAudits(args) {
    return StudioData.sampleAuditsFor(args?.niche || "all", BridgeActions.PAGE);
  }

  static async readPage(url) {
    if (typeof DOMParser === "undefined") {
      throw new Error("Reading the site's page needs a browser.");
    }
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`The site's page answered ${response.status}.`);
    }
    const page = new DOMParser().parseFromString(trustedHtml(await response.text()), "text/html");
    const base = page.createElement("base");
    base.href = url;
    page.head.prepend(base);
    return page;
  }
}

export const registerActions = BridgeActions.registerActions;
