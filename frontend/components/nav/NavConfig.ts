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
            { labelKey: "panels.explore.about", href: p("/about"), descKey: "panels.explore.aboutDesc" },
            { labelKey: "panels.explore.ourHistory", href: p("/about/our-history") },
            { labelKey: "panels.explore.leadership", href: p("/about/leadership") },
            { labelKey: "panels.explore.partners", href: p("/about/partners") },
          ],
        },
      ],
      rail: {
        kickerKey:    "panels.explore.railKicker",
        titleKey:     "panels.explore.railTitle",
        bodyKey:      "panels.explore.railBody",
        linkLabelKey: "panels.explore.railLink",
        href:         p("/about"),
      },
    },
    {
      id: "grow",
      labelKey: "grow",
      panelType: "mega",
      groups: [
        {
          headingKey: "panels.grow.shapePolicyHeading",
          headingHref: p("/grow/shape-policy"),
          links: [
            { labelKey: "panels.grow.policyOverview",     href: p("/grow/shape-policy") },
            { labelKey: "panels.grow.policyAgenda",       href: p("/grow/policy-agenda") },
            { labelKey: "panels.grow.marketIntelligence", href: p("/grow/market-intelligence") },
          ],
        },
        {
          headingKey: "panels.grow.innovateHeading",
          headingHref: p("/grow/innovate"),
          links: [
            { labelKey: "panels.grow.innovateOverview",    href: p("/grow/innovate") },
            { labelKey: "panels.grow.sustainabilityLabel", href: p("/grow/sustainability-label") },
            { labelKey: "panels.grow.chamberBoost",        href: p("/grow/chamber-boost") },
          ],
        },
        {
          headingKey: "panels.grow.connectHeading",
          headingHref: p("/grow"),
          links: [
            { labelKey: "panels.grow.marketExpansion",            href: p("/grow/market-expansion") },
            { labelKey: "panels.grow.businessMatchmaking",        href: p("/grow/business-matchmaking") },
            { labelKey: "panels.grow.internationalOpportunities", href: p("/grow/international-opportunities") },
            { labelKey: "panels.grow.chamberCorridors",           href: p("/grow/chamber-corridors") },
            { labelKey: "panels.grow.globalTendersHub",           href: p("/grow/global-tenders-hub") },
          ],
        },
        {
          headingKey: "panels.grow.committeesHeading",
          links: [
            { labelKey: "panels.grow.workingGroups",    href: p("/about/working-groups") },
            { labelKey: "panels.grow.businessCouncils", href: p("/grow/business-councils") },
          ],
        },
      ],
      rail: {
        kickerKey:    "panels.grow.railKicker",
        titleKey:     "panels.grow.railTitle",
        bodyKey:      "panels.grow.railBody",
        linkLabelKey: "panels.grow.railLink",
        href:         p("/grow/chamber-boost"),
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
          links: [
            { labelKey: "panels.whatsOn.eventsCalendar", href: p("/events") },
            { labelKey: "panels.whatsOn.upcomingEvents", href: p("/events/upcoming") },
            { labelKey: "panels.whatsOn.pastEvents", href: p("/events/past") },
          ],
        },
        {
          headingKey: "panels.whatsOn.mediaHeading",
          links: [
            { labelKey: "panels.whatsOn.newsInsights", href: p("/news") },
            { labelKey: "panels.whatsOn.gallery", href: p("/about/gallery") },
            { labelKey: "panels.whatsOn.publications", href: p("/resources/publications") },
            { labelKey: "panels.whatsOn.resources", href: p("/resources") },
            { labelKey: "panels.whatsOn.reports", href: p("/resources/reports") },
          ],
        },
      ],
      rail: {
        kickerKey:    "panels.whatsOn.railKicker",
        titleKey:     "panels.whatsOn.railTitle",
        bodyKey:      "panels.whatsOn.railBody",
        linkLabelKey: "panels.whatsOn.railLink",
        href:         p("/events"),
      },
    },
    {
      id: "join",
      labelKey: "join",
      panelType: "mega",
      groups: [
        {
          links: [
            { labelKey: "panels.join.membershipOverview", href: p("/join"), descKey: "panels.join.membershipOverviewDesc" },
            { labelKey: "panels.join.joinOrApply", href: p("/join/apply") },
          ],
        },
      ],
      rail: {
        kickerKey:    "panels.join.railKicker",
        titleKey:     "panels.join.railTitle",
        bodyKey:      "panels.join.railBody",
        linkLabelKey: "panels.join.railLink",
        href:         p("/join/apply"),
      },
    },
    {
      id: "network",
      labelKey: "network",
      panelType: "mega",
      groups: [
        {
          links: [
            { labelKey: "panels.network.affiliatesHub", href: p("/affiliates-hub"), descKey: "panels.network.affiliatesHubDesc" },
            { labelKey: "panels.network.arbitrateAD", href: p("/network/arbitratead") },
            { labelKey: "panels.network.skea", href: p("/network/skea") },
            { labelKey: "panels.network.adybc", href: p("/network/adybc") },
            { labelKey: "panels.network.adbwc", href: p("/network/adbwc") },
            { labelKey: "panels.network.efa", href: p("/network/efa") },
            { labelKey: "panels.network.adsm", href: p("/network/adsm-uae-academy") },
            { labelKey: "panels.network.adfbc", href: p("/network/adfbc") },
          ],
        },
      ],
      rail: {
        kickerKey:    "panels.network.railKicker",
        titleKey:     "panels.network.railTitle",
        bodyKey:      "panels.network.railBody",
        linkLabelKey: "panels.network.railLink",
        href:         p("/network/arbitratead"),
      },
    },
  ];
}
