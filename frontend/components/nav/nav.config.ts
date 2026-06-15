export type NodeType = "Hub" | "Page";

export interface NavDeepItem {
  labelKey: string;
  href: string;
}

export interface NavPanelItem {
  id: string;
  nodeType: NodeType;
  labelKey: string;
  href: string;
  blurbKey?: string;
  deepItems?: NavDeepItem[]; // Hub only — Col 3 children
}

export interface NavSection {
  id: string;
  labelKey: string;
  imageSrc?: string;
  items: NavPanelItem[];
}

export interface NavQuickLink {
  labelKey: string;
  href: string;
}

export interface NavConfig {
  sections: NavSection[];
  quickLinks: NavQuickLink[];
}

export function buildNavConfig(locale: string): NavConfig {
  const p = (path: string) => `/${locale}${path}`;

  return {
    sections: [
      {
        id: "explore",
        labelKey: "overlay.explore.sectionLabel",
        imageSrc: "/images/arbitrateAD/arbitrate-about-1.png",
        items: [
          { id: "aboutChamber", nodeType: "Page", labelKey: "overlay.explore.aboutChamber", href: p("/explore/about") },
          { id: "ourHistory",  nodeType: "Page", labelKey: "overlay.explore.ourHistory",  href: p("/explore/history") },
          { id: "leadership",  nodeType: "Page", labelKey: "overlay.explore.leadership",  href: p("/explore/leadership") },
          { id: "ourPartners", nodeType: "Page", labelKey: "overlay.explore.ourPartners", href: p("/explore/partners") },
        ],
      },
      {
        id: "grow",
        labelKey: "overlay.grow.sectionLabel",
        imageSrc: "/images/arbitratead-bg.png",
        items: [
          {
            id: "connectGrow",
            nodeType: "Hub",
            labelKey: "overlay.grow.connectGrow",
            href: p("/grow/connect"),
            blurbKey: "overlay.grow.connectGrowBlurb",
            deepItems: [
              { labelKey: "overlay.grow.connectGrowDeep_matchmaking",  href: p("/grow/connect/matchmaking") },
              { labelKey: "overlay.grow.connectGrowDeep_international", href: p("/grow/connect/international-opportunities") },
              { labelKey: "overlay.grow.connectGrowDeep_tradeMissions", href: p("/grow/connect/trade-missions") },
              { labelKey: "overlay.grow.connectGrowDeep_tenders",      href: p("/grow/connect/global-tenders") },
            ],
          },
          {
            id: "shapePolicy",
            nodeType: "Hub",
            labelKey: "overlay.grow.shapePolicy",
            href: p("/grow/shape-policy"),
            blurbKey: "overlay.grow.shapePolicyBlurb",
            deepItems: [
              { labelKey: "overlay.grow.shapePolicyDeep_workingGroups", href: p("/grow/shape-policy/working-groups") },
              { labelKey: "overlay.grow.shapePolicyDeep_agenda",        href: p("/grow/shape-policy/agenda") },
            ],
          },
          {
            id: "innovateAccelerate",
            nodeType: "Hub",
            labelKey: "overlay.grow.innovateAccelerate",
            href: p("/grow/innovate"),
            blurbKey: "overlay.grow.innovateAccelerateBlurb",
            deepItems: [
              { labelKey: "overlay.grow.innovateAccelerateDeep_sustainability", href: p("/grow/innovate/sustainability-label") },
              { labelKey: "overlay.grow.innovateAccelerateDeep_privileges",    href: p("/grow/innovate/member-privileges") },
            ],
          },
          {
            id: "ecosystemBuilding",
            nodeType: "Hub",
            labelKey: "overlay.grow.ecosystemBuilding",
            href: p("/grow/ecosystem"),
            blurbKey: "overlay.grow.ecosystemBuildingBlurb",
            deepItems: [
              { labelKey: "overlay.grow.ecosystemBuildingDeep_councils", href: p("/grow/ecosystem/business-councils") },
            ],
          },
          {
            id: "accessMarketInsights",
            nodeType: "Hub",
            labelKey: "overlay.grow.accessMarketInsights",
            href: p("/grow/insights"),
            blurbKey: "overlay.grow.accessMarketInsightsBlurb",
            // Slim hub — no deep children yet
          },
        ],
      },
      {
        id: "services",
        labelKey: "overlay.services.sectionLabel",
        imageSrc: "/images/arbitrateAD/arbitrate-about-2.png",
        items: [
          {
            id: "servicesOverview",
            nodeType: "Hub",
            labelKey: "overlay.services.servicesOverview",
            href: p("/services"),
            blurbKey: "overlay.services.servicesOverviewBlurb",
          },
          { id: "browseAllServices", nodeType: "Page", labelKey: "overlay.services.browseAllServices", href: p("/services/directory") },
        ],
      },
      {
        id: "whatsOn",
        labelKey: "overlay.whatsOn.sectionLabel",
        imageSrc: "/images/arbitrateAD/events/event-1.png",
        items: [
          {
            id: "events",
            nodeType: "Hub",
            labelKey: "overlay.whatsOn.events",
            href: p("/whats-on/events"),
            blurbKey: "overlay.whatsOn.eventsBlurb",
            deepItems: [
              { labelKey: "overlay.whatsOn.eventsDeep_upcoming", href: p("/whats-on/events/upcoming") },
              { labelKey: "overlay.whatsOn.eventsDeep_past",     href: p("/whats-on/events/past") },
            ],
          },
          {
            id: "mediaRoom",
            nodeType: "Hub",
            labelKey: "overlay.whatsOn.mediaRoom",
            href: p("/whats-on/media"),
            blurbKey: "overlay.whatsOn.mediaRoomBlurb",
            deepItems: [
              { labelKey: "overlay.whatsOn.mediaRoomDeep_news",         href: p("/whats-on/news") },
              { labelKey: "overlay.whatsOn.mediaRoomDeep_reports",      href: p("/whats-on/reports") },
              { labelKey: "overlay.whatsOn.mediaRoomDeep_resources",    href: p("/whats-on/resources") },
              { labelKey: "overlay.whatsOn.mediaRoomDeep_publications", href: p("/whats-on/publications") },
              { labelKey: "overlay.whatsOn.mediaRoomDeep_gallery",      href: p("/whats-on/gallery") },
            ],
          },
        ],
      },
      {
        id: "join",
        labelKey: "overlay.join.sectionLabel",
        imageSrc: "/images/arbitratead-process-01.png",
        items: [
          {
            id: "membershipOverview",
            nodeType: "Hub",
            labelKey: "overlay.join.membershipOverview",
            href: p("/membership"),
            blurbKey: "overlay.join.membershipOverviewBlurb",
          },
          { id: "joinOrApply", nodeType: "Page", labelKey: "overlay.join.joinOrApply", href: p("/membership/join") },
        ],
      },
      {
        id: "network",
        labelKey: "overlay.network.sectionLabel",
        imageSrc: "/images/arbitrateAD/ab-role-bg.png",
        items: [
          {
            id: "affiliatesHub",
            nodeType: "Hub",
            labelKey: "overlay.network.affiliatesHub",
            href: p("/affiliates"),
            blurbKey: "overlay.network.affiliatesHubBlurb",
            deepItems: [
              { labelKey: "overlay.network.affiliatesHubDeep_arbitratead", href: p("/affiliates/arbitratead") },
              { labelKey: "overlay.network.affiliatesHubDeep_skea",        href: p("/affiliates/skea") },
              { labelKey: "overlay.network.affiliatesHubDeep_adybc",       href: p("/affiliates/adybc") },
              { labelKey: "overlay.network.affiliatesHubDeep_adbwc",       href: p("/affiliates/adbwc") },
              { labelKey: "overlay.network.affiliatesHubDeep_efa",         href: p("/affiliates/efa") },
              { labelKey: "overlay.network.affiliatesHubDeep_adsm",        href: p("/affiliates/adsm") },
              { labelKey: "overlay.network.affiliatesHubDeep_adfbc",       href: p("/affiliates/adfbc") },
            ],
          },
        ],
      },
    ],
    quickLinks: [
      { labelKey: "overlay.quickFindBiz", href: p("/find-businesses") },
      { labelKey: "overlay.quickContact", href: p("/contact") },
      { labelKey: "overlay.quickFAQ",     href: p("/faq") },
      // A–Z Index: no route yet — see HUMAN-TASKS.md
      { labelKey: "overlay.quickAZ",      href: "#" },
      { labelKey: "overlay.quickLogin",   href: "/login" },
    ],
  };
}
