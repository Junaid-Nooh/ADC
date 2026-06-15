/**
 * @deprecated Superseded by nav.config.ts (nav refactor).
 * Dead code — no longer imported. Remove in cleanup pass.
 */
export type PanelType = "mega";

export interface NavLink {
  labelKey: string;
  href: string;
  descKey?: string;
}

export interface NavGroup {
  headingKey?: string;
  headingHref?: string; // when set, heading renders as a link to the section hub
  links: NavLink[];
}

export interface NavRail {
  kickerKey: string;
  titleKey: string;
  bodyKey: string;
  linkLabelKey: string;
  href: string;
}

export interface NavItemConfig {
  id: string;
  labelKey: string;
  panelType: PanelType;
  groups: NavGroup[];
  rail?: NavRail;
  wide?: boolean;
}

export interface NavLinkTranslated {
  label: string;
  href: string;
  desc?: string;
}

export interface NavGroupTranslated {
  heading?: string;
  headingHref?: string;
  links: NavLinkTranslated[];
}

export interface NavRailTranslated {
  kicker: string;
  title: string;
  body: string;
  linkLabel: string;
  href: string;
}

export interface NavItemTranslated {
  id: string;
  label: string;
  panelType: PanelType;
  groups: NavGroupTranslated[];
  rail?: NavRailTranslated;
  wide?: boolean;
}

export function buildNavItems(locale: string): NavItemConfig[] {
  const p = (path: string) => `/${locale}${path}`;
  return [
    {
      id: "explore",
      labelKey: "explore",
      panelType: "mega",
      groups: [
        {
          links: [
            { labelKey: "panels.explore.about", href: p("/explore/about-us"), descKey: "panels.explore.aboutDesc" },
            { labelKey: "panels.explore.ourHistory", href: p("/explore/history") },
            { labelKey: "panels.explore.leadership", href: p("/explore/leadership") },
            { labelKey: "panels.explore.partners", href: p("/explore/partners") },
          ],
        },
      ],
      rail: {
        kickerKey:    "panels.explore.railKicker",
        titleKey:     "panels.explore.railTitle",
        bodyKey:      "panels.explore.railBody",
        linkLabelKey: "panels.explore.railLink",
        href:         p("/explore/about-us"),
      },
    },
    {
      id: "grow",
      labelKey: "grow",
      panelType: "mega",
      groups: [
        {
          headingKey: "panels.grow.ecosystemHeading",
          headingHref: p("/grow/ecosystem/business-councils"),
          links: [
            { labelKey: "panels.grow.businessCouncils", href: p("/grow/ecosystem/business-councils") },
          ],
        },
        {
          headingKey: "panels.grow.shapePolicyHeading",
          headingHref: p("/grow/shape-policy"),
          links: [
            { labelKey: "panels.grow.policyOverview",  href: p("/grow/shape-policy") },
            { labelKey: "panels.grow.workingGroups",   href: p("/grow/shape-policy/working-groups") },
            { labelKey: "panels.grow.policyAgenda",    href: p("/grow/shape-policy/agenda") },
          ],
        },
        {
          headingKey: "panels.grow.innovateHeading",
          headingHref: p("/grow/innovate"),
          links: [
            { labelKey: "panels.grow.innovateOverview",    href: p("/grow/innovate") },
            { labelKey: "panels.grow.sustainabilityLabel", href: p("/grow/innovate/sustainability-label") },
            { labelKey: "panels.grow.memberPrivileges",    href: p("/grow/innovate/member-privileges") },
          ],
        },
        {
          headingKey: "panels.grow.connectHeading",
          headingHref: p("/grow/connect"),
          links: [
            { labelKey: "panels.grow.marketExpansion",            href: p("/grow/connect") },
            { labelKey: "panels.grow.businessMatchmaking",        href: p("/grow/connect/matchmaking") },
            { labelKey: "panels.grow.internationalOpportunities", href: p("/grow/connect/international-opportunities") },
            { labelKey: "panels.grow.tradeMissions",               href: p("/grow/connect/trade-missions") },
            { labelKey: "panels.grow.globalTendersHub",           href: p("/grow/connect/global-tenders") },
          ],
        },
        {
          headingKey: "panels.grow.insightsHeading",
          headingHref: p("/grow/insights"),
          links: [
            { labelKey: "panels.grow.marketIntelligence", href: p("/grow/insights") },
          ],
        },
      ],
      rail: {
        kickerKey:    "panels.grow.railKicker",
        titleKey:     "panels.grow.railTitle",
        bodyKey:      "panels.grow.railBody",
        linkLabelKey: "panels.grow.railLink",
        href:         p("/grow/innovate/member-privileges"),
      },
    },
    {
      id: "services",
      labelKey: "services",
      panelType: "mega",
      groups: [
        {
          links: [
            { labelKey: "panels.services.overview", href: p("/services"), descKey: "panels.services.overviewDesc" },
            { labelKey: "panels.services.browseAll", href: p("/services") },
          ],
        },
      ],
      rail: {
        kickerKey:    "panels.services.railKicker",
        titleKey:     "panels.services.railTitle",
        bodyKey:      "panels.services.railBody",
        linkLabelKey: "panels.services.railLink",
        href:         p("/contact"),
      },
    },
    {
      id: "whatsOn",
      labelKey: "whatsOn",
      panelType: "mega",
      groups: [
        {
          headingKey: "panels.whatsOn.eventsHeading",
          headingHref: p("/whats-on/events"),
          links: [
            { labelKey: "panels.whatsOn.eventsCalendar", href: p("/whats-on/events") },
            { labelKey: "panels.whatsOn.upcomingEvents", href: p("/whats-on/events/upcoming") },
            { labelKey: "panels.whatsOn.pastEvents", href: p("/whats-on/events/past") },
          ],
        },
        {
          headingKey: "panels.whatsOn.mediaHeading",
          headingHref: p("/whats-on/media"),
          links: [
            { labelKey: "panels.whatsOn.newsInsights", href: p("/whats-on/media/news") },
            { labelKey: "panels.whatsOn.gallery", href: p("/whats-on/media/gallery") },
            { labelKey: "panels.whatsOn.publications", href: p("/whats-on/media/publications") },
            { labelKey: "panels.whatsOn.reports", href: p("/whats-on/media/reports") },
            { labelKey: "panels.whatsOn.resources", href: p("/whats-on/media/resources") },
          ],
        },
      ],
      rail: {
        kickerKey:    "panels.whatsOn.railKicker",
        titleKey:     "panels.whatsOn.railTitle",
        bodyKey:      "panels.whatsOn.railBody",
        linkLabelKey: "panels.whatsOn.railLink",
        href:         p("/whats-on/events"),
      },
    },
    {
      id: "join",
      labelKey: "join",
      panelType: "mega",
      groups: [
        {
          links: [
            { labelKey: "panels.join.membershipOverview", href: p("/membership"), descKey: "panels.join.membershipOverviewDesc" },
            { labelKey: "panels.join.joinOrApply", href: p("/membership/join") },
          ],
        },
      ],
      rail: {
        kickerKey:    "panels.join.railKicker",
        titleKey:     "panels.join.railTitle",
        bodyKey:      "panels.join.railBody",
        linkLabelKey: "panels.join.railLink",
        href:         p("/membership/join"),
      },
    },
    {
      id: "network",
      labelKey: "network",
      panelType: "mega",
      groups: [
        {
          links: [
            { labelKey: "panels.network.affiliatesHub", href: p("/affiliates"), descKey: "panels.network.affiliatesHubDesc" },
            { labelKey: "panels.network.arbitrateAD", href: p("/affiliates/arbitratead") },
            { labelKey: "panels.network.skea", href: p("/affiliates/skea") },
            { labelKey: "panels.network.adybc", href: p("/affiliates/adybc") },
            { labelKey: "panels.network.adbwc", href: p("/affiliates/adbwc") },
            { labelKey: "panels.network.efa", href: p("/affiliates/efa") },
            { labelKey: "panels.network.adsm", href: p("/affiliates/adsm") },
            { labelKey: "panels.network.adfbc", href: p("/affiliates/adfbc") },
          ],
        },
      ],
      rail: {
        kickerKey:    "panels.network.railKicker",
        titleKey:     "panels.network.railTitle",
        bodyKey:      "panels.network.railBody",
        linkLabelKey: "panels.network.railLink",
        href:         p("/affiliates/arbitratead"),
      },
    },
  ];
}
