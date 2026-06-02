export interface PostBase {
  id: string;
  slug?: string; // Custom SEO-friendly slug (optional)
  title: string;
  date: string;
  formattedDate: string;
  readTime: string;
  category: string;
  excerpt?: string;
  description?: string;
  keywords?: string[] | string;
  canonical?: string;
  image?: string;
  schema?: {
    "@type": string;
    headline: string;
    description: string;
    keywords: string[] | string;
    author: string;
    publisher: string;
  };
  author: {
    name: string;
    title: string;
    bio?: string;
    avatar: string;
  };
}

export interface PostData extends PostBase {
  content: string;
  htmlContent: string;
}
