export type THeader = {
  categories: {
    id: string;
    name: string;
    sections: {
      id: string;
      name: string;
      items: {
        name: string;
        href: string;
      }[];
    }[];
    featured: {
      name: string;
      href: string;
      imageSrc: string;
      imageAlt: string;
    }[];
  }[];
  pages: {
    name: string;
    href: string;
  }[];
};
