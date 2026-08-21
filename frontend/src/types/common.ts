export interface NavItem {
  title: string;
  items: { label: string; slug: string }[];
}

export interface HeaderData {
  logo: { first: string; second: string };
  links: {
    why: string;
    explore: string;
    plan: string;
    enterprise: string;
    getStarted: string;
  };
  dropdown: {
    solutions: NavItem;
    features: NavItem;
    aiEcosystem: NavItem;
    productivity: NavItem;
  };
  modal: {
    title: string;
    subtitle: string;
    options: { text: string; icon: string }[];
  };
}

export interface FooterData {
  logo: string;
  tagline: string;
  links: { text: string; url: string }[];
  copyright: string;
}

export interface CommonData {
  header: HeaderData;
  footer: FooterData;
}
