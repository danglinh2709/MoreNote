export interface WhyPageData {
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  features: {
    id: string;
    tag: string;
    title: string;
    description: string;
    cta: string;
    image: string;
  }[];
  grid: {
    title: string;
    items: {
      icon: string;
      title: string;
      description: string;
    }[];
  };
}

export interface EnterpriseData {
  hero: {
    title: string;
    description: string;
    primaryCTA: string;
    secondaryCTA: string;
  };
  benefits: {
    title: string;
    items: {
      icon: string;
      title: string;
      description: string;
    }[];
  };
  features: {
    title: string;
    description: string;
    image: string;
    reverse?: boolean;
  }[];
  cta: {
    title: string;
    subtitle: string;
    button: string;
  };
}
