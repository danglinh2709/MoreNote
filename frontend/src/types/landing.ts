export interface LandingData {
  introduction: {
    title: string;
    titleSpan: string;
    content: string;
    cta: string;
  };
  benefit: {
    trustText: string;
    rating: string;
    ratingsCount: string;
    downloads: string;
    downloadsText: string;
    generalContent: string;
    whyTitle: string;
    whyTitleSpan: string;
    items: {
      icon: string;
      title: string;
      description: string;
    }[];
    cta: string;
  };
  privacy: {
    title: string;
    description: string;
    items: {
      icon: string;
      title: string;
      description: string;
    }[];
  };
  introFeature: {
    title: string;
    description: string;
    content: string;
    image: string;
    cta: string;
  };
  customer: {
    title: string;
    items: {
      rating: number;
      title: string;
      comment: string;
      user: { name: string; avatar: string };
    }[];
  };
  introADD: {
    title: string;
    description: string;
    placeholder: string;
    buttonText: string;
  };
}
