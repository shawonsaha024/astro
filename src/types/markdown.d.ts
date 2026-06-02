declare module '@/lib/markdown' {
  export interface PostData {
    id: string;
    title: string;
    date: string;
    formattedDate: string;
    readTime: string;
    category: string;
    excerpt?: string;
    content: string;
    htmlContent: string;
    author: {
      name: string;
      title: string;
      avatar: string;
    };
  }

  export function getSortedPostsData(): Promise<PostData[]>;
  export function getPostData(id: string): Promise<PostData | null>;
  export function getAllPostIds(): Array<{ params: { slug: string } }>;
}
