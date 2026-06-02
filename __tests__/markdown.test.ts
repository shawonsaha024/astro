import { describe, it, expect } from '@jest/globals';
import { getSortedPostsData, getPostData, getAllPostIds, getAllPosts } from '../lib/markdown';

describe('Markdown Utility Functions', () => {

  // Test getSortedPostsData
  it('should return an array of posts sorted by date', async () => {
    const posts = await getSortedPostsData();
    expect(Array.isArray(posts)).toBe(true);
    
    // If there are posts, check they're sorted by date (newest first)
    if (posts.length > 1) {
      const firstDate = new Date(posts[0].date).getTime();
      const secondDate = new Date(posts[1].date).getTime();
      expect(firstDate).toBeGreaterThanOrEqual(secondDate);
    }
  });

  // Test getPostData with a known post ID
  it('should return post data for a valid post ID', async () => {
    // First get all post IDs to test with
    const postIds = getAllPostIds();
    expect(Array.isArray(postIds)).toBe(true);
    
    if (postIds.length > 0) {
      const postId = postIds[0].params.slug;
      const post = await getPostData(postId);
      
      expect(post).not.toBeNull();
      if (post) {
        expect(post).toHaveProperty('id');
        expect(post).toHaveProperty('title');
        expect(post).toHaveProperty('date');
        expect(post).toHaveProperty('content');
        expect(post).toHaveProperty('htmlContent');
        expect(post).toHaveProperty('excerpt');
        expect(post).toHaveProperty('author');
        
        // Check author properties
        expect(post.author).toHaveProperty('name');
        expect(post.author).toHaveProperty('title');
        expect(post.author).toHaveProperty('bio');
        expect(post.author).toHaveProperty('avatar');
      }
    }
  });

  // Test getAllPostIds
  it('should return an array of post IDs with slugs', () => {
    const postIds = getAllPostIds();
    expect(Array.isArray(postIds)).toBe(true);
    
    if (postIds.length > 0) {
      expect(postIds[0]).toHaveProperty('params');
      expect(postIds[0].params).toHaveProperty('slug');
      expect(typeof postIds[0].params.slug).toBe('string');
    }
  });

  // Test getAllPosts
  it('should return an array of all posts with excerpts', async () => {
    const posts = await getAllPosts();
    expect(Array.isArray(posts)).toBe(true);
    
    if (posts.length > 0) {
      const post = posts[0];
      expect(post).toHaveProperty('excerpt');
      expect(typeof post.excerpt).toBe('string');
      expect(post.excerpt.length).toBeGreaterThan(0);
    }
  });
});
