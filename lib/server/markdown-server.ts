import { readFileSync, readdirSync, existsSync } from 'fs';
import { join } from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import gfm from 'remark-gfm'; // Import the remark-gfm plugin
import { PostData, PostBase } from '@lib/types/blog';

const postsDirectory = join(process.cwd(), 'content/blog');

export async function fetchAllBlogPosts(): Promise<PostBase[]> {
  try {
    if (!existsSync(postsDirectory)) {
      console.error('Posts directory does not exist:', postsDirectory);
      return [];
    }

    const fileNames = readdirSync(postsDirectory);
    const allPostsData = fileNames
      .filter(fileName => fileName.endsWith('.md'))
      .map((fileName): PostBase | null => {
        try {
          const id = fileName.replace(/\.md$/, '');
          const fullPath = join(postsDirectory, fileName);
          const fileContents = readFileSync(fullPath, 'utf8');
          const matterResult = matter(fileContents);
          
          return {
            id,
            title: matterResult.data.title || 'No Title',
            date: matterResult.data.date || '',
            formattedDate: matterResult.data.formattedDate || '',
            readTime: matterResult.data.readTime || '',
            category: matterResult.data.category || '',
            excerpt: matterResult.data.excerpt || '',
            author: matterResult.data.author || {
              name: 'Unknown',
              title: 'Author',
              avatar: ''
            }
          };
        } catch (error) {
          console.error(`Error processing file ${fileName}:`, error);
          return null;
        }
      })
      .filter((post): post is PostBase => post !== null); // Type guard to filter out nulls

    return allPostsData;
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
}

export async function fetchBlogPost(slug: string): Promise<PostData | null> {
  try {
    const fullPath = join(postsDirectory, `${slug}.md`);
    
    if (!existsSync(fullPath)) {
      console.error('Post file does not exist:', fullPath);
      return null;
    }

    const fileContents = readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);
    
    const processedContent = await remark()
      .use(gfm) // Add the remark-gfm plugin
      .use(html)
      .process(matterResult.content);
    const htmlContent = processedContent.toString();

    // Ensure all required fields are present with proper types
    const postData: PostData = {
      id: slug,
      title: matterResult.data.title || 'No Title',
      date: matterResult.data.date || new Date().toISOString(),
      formattedDate: matterResult.data.formattedDate || '',
      readTime: matterResult.data.readTime || '5 min read',
      category: matterResult.data.category || 'Uncategorized',
      excerpt: matterResult.data.excerpt || '',
      content: matterResult.content,
      htmlContent,
      author: {
        name: matterResult.data.author?.name || 'Unknown',
        title: matterResult.data.author?.title || 'Author',
        bio: matterResult.data.author?.bio,
        avatar: matterResult.data.author?.avatar || ''
      },
    };

    return postData;
  } catch (error) {
    console.error(`Error fetching blog post ${slug}:`, error);
    return null;
  }
}