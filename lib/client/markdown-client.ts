import { PostBase, PostData } from '@lib/types/blog';

// Client-side data fetching for blog posts
export async function fetchBlogPosts(): Promise<PostBase[]> {
  try {
    const res = await fetch('/api/blog');
    
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to fetch blog posts');
    }
    
    return await res.json();
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    throw new Error('Failed to fetch blog posts. Please try again later.');
  }
}


export async function fetchBlogPost(slug: string): Promise<PostData> {
  try {
    const res = await fetch(`/api/blog/${slug}`);
    
    if (!res.ok) {
      if (res.status === 404) {
        throw new Error('The requested blog post was not found.');
      }
      
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to fetch blog post');
    }
    
    return await res.json();
  } catch (error) {
    console.error(`Error fetching blog post ${slug}:`, error);
    throw error instanceof Error 
      ? error 
      : new Error('Failed to load blog post. Please try again later.');
  }
}

export async function fetchAllPostSlugs(): Promise<{ slug: string }[]> {
  try {
    const res = await fetch('/api/blog/slugs');
    
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to fetch post slugs');
    }
    
    return await res.json();
  } catch (error) {
    console.error('Error fetching post slugs:', error);
    throw new Error('Failed to fetch post slugs. Please try again later.');
  }
}
