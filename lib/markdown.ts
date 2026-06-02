import { promises as fs } from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import gfm from 'remark-gfm';
import { format } from 'date-fns';

// Create a single remark processor with both plugins
const markdownProcessor = remark()
  .use(gfm)
  .use(html);

// Generate SEO-friendly slug from title
function generateSlugFromTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}

// Process markdown content with GFM and HTML support
async function processMarkdown(content: string): Promise<string> {
  const result = await markdownProcessor.process(content);
  return result.toString();
}

// Get the posts directory path
const postsDirectory = path.resolve(process.cwd(), 'content/blog');

// Helper function to safely read directory
const readDirectorySafe = async (dir: string): Promise<string[]> => {
  try {
    return await fs.readdir(dir);
  } catch (error) {
    console.error(`Error reading directory ${dir}:`, error);
    return [];
  }
};

// Helper function to safely read file
const readFileSafe = async (filePath: string): Promise<string | null> => {
  try {
    return await fs.readFile(filePath, 'utf8');
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error);
    return null;
  }
};

export interface PostData {
  id: string;
  slug?: string;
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
  schema?: any;
  content: string;
  htmlContent: string;
  author: {
    name: string;
    title: string;
    bio?: string;
    avatar: string;
  };
}

// Base post type without the content fields
export interface PostBase extends Omit<PostData, 'content' | 'htmlContent'> {}

// Helper function to sort posts by date
const sortByDate = (a: { date: string }, b: { date: string }): number => {
  const dateA = new Date(a.date).getTime();
  const dateB = new Date(b.date).getTime();
  return dateB - dateA; // Sort by newest first
};

async function getSortedPostsData(): Promise<PostBase[]> {
  try {
    // Get file names under /posts
    const fileNames = await readDirectorySafe(postsDirectory);
    
    const allPostsData = await Promise.all(
      fileNames
        .filter((fileName: string) => fileName.endsWith('.md'))
        .map(async (fileName: string) => {
          // Remove ".md" from file name to get id
          const id = fileName.replace(/\.md$/, '');
          
          // Read markdown file as string
          const fullPath = path.join(postsDirectory, fileName);
          const fileContents = await readFileSafe(fullPath);
          
          if (!fileContents) {
            return null;
          }
          
          // Use gray-matter to parse the post metadata section
          const matterResult = matter(fileContents);
          
          // Combine the data with the id
          const title = matterResult.data.title || 'Untitled';
          const customSlug = matterResult.data.slug || generateSlugFromTitle(title);
          
          return {
            id,
            slug: customSlug,
            title,
            date: matterResult.data.date || new Date().toISOString(),
            formattedDate: matterResult.data.date 
              ? format(new Date(matterResult.data.date), 'MMMM d, yyyy')
              : 'No date',
            readTime: matterResult.data.readTime || '5 min read',
            category: matterResult.data.category || 'Uncategorized',
            excerpt: matterResult.data.excerpt || '',
            description: matterResult.data.description || matterResult.data.excerpt || '',
            keywords: matterResult.data.keywords || [],
            canonical: matterResult.data.canonical || `https://shadhanaoccultworld.com/blog/${customSlug}`,
            image: matterResult.data.image || '',
            schema: matterResult.data.schema,
            content: matterResult.content,
            htmlContent: '', // Will be populated later
            author: {
              name: matterResult.data.author?.name || 'Anonymous',
              title: matterResult.data.author?.title || 'Writer',
              bio: matterResult.data.author?.bio,
              avatar: matterResult.data.author?.avatar || '/images/default-avatar.png',
            },
          };
        })
    );
    
    // Filter out any null results
    const validPosts = allPostsData.filter((post): post is NonNullable<typeof post> => post !== null);
    
    // Map to base post objects
    return validPosts
      .map((post) => {
        const { content, htmlContent, ...preview } = post;
        return preview;
      })
      .sort(sortByDate);
  } catch (error) {
    console.error('Error in getSortedPostsData:', error);
    return [];
  }
}

async function getPostData(id: string): Promise<PostData | null> {
  try {
    console.log('getPostData called with id:', id);
    const fullPath = path.join(postsDirectory, `${id}.md`);
    console.log('Looking for post at path:', fullPath);
    
    // Check if file exists
    try {
      await fs.access(fullPath);
      console.log('Post file exists');
    } catch (err) {
      console.error('Post file does not exist:', fullPath);
      return null;
    }
    
    const fileContents = await readFileSafe(fullPath);
    console.log('File contents length:', fileContents?.length || 0);
    
    if (!fileContents) {
      return null;
    }
    
    // Use gray-matter to parse the post metadata section
    const matterResult = matter(fileContents);
    
    // Convert markdown to HTML with GFM support
    const contentHtml = await processMarkdown(matterResult.content);
    
    // Combine the data with the id and contentHtml
    const title = matterResult.data.title || 'Untitled';
    const customSlug = matterResult.data.slug || generateSlugFromTitle(title);
    
    return {
      id,
      slug: customSlug,
      title,
      date: matterResult.data.date || new Date().toISOString(),
      formattedDate: matterResult.data.date 
        ? format(new Date(matterResult.data.date), 'MMMM d, yyyy')
        : 'No date',
      readTime: matterResult.data.readTime || '5 min read',
      category: matterResult.data.category || 'Uncategorized',
      excerpt: matterResult.data.excerpt || '',
      description: matterResult.data.description || matterResult.data.excerpt || '',
      keywords: matterResult.data.keywords || [],
      canonical: matterResult.data.canonical || `https://shadhanaoccultworld.com/blog/${customSlug}`,
      image: matterResult.data.image || '',
      schema: matterResult.data.schema,
      content: matterResult.content,
      htmlContent: contentHtml,
      author: {
        name: matterResult.data.author?.name || 'Anonymous',
        title: matterResult.data.author?.title || 'Writer',
        bio: matterResult.data.author?.bio,
        avatar: matterResult.data.author?.avatar || '/images/default-avatar.png',
      },
    };
  } catch (error) {
    console.error(`Error in getPostData for id ${id}:`, error);
    return null;
  }
}

export interface PostIdParams {
  params: {
    slug: string;
  };
}

async function getAllPostIds(): Promise<{ params: { slug: string } }[]> {
  try {
    console.log('Posts directory:', postsDirectory);
    const fileNames = await readDirectorySafe(postsDirectory);
    console.log('Found markdown files:', fileNames);
    
    const ids = fileNames
      .filter((fileName: string) => {
        const isMd = fileName.endsWith('.md');
        if (!isMd) {
          console.log('Skipping non-markdown file:', fileName);
        }
        return isMd;
      })
      .map((fileName: string) => {
        const slug = fileName.replace(/\.md$/, '');
        console.log('Processing file:', fileName, '-> Slug:', slug);
        return {
          params: { slug },
        };
      });
      
    console.log('Generated post IDs:', ids);
    return ids;
  } catch (error) {
    console.error('Error in getAllPostIds:', error);
    return [];
  }
}

async function getAllPosts(): Promise<PostData[]> {
  try {
    const fileNames = await readDirectorySafe(postsDirectory);
    const allPostsData = await Promise.all(
      fileNames
        .filter((fileName) => fileName.endsWith('.md'))
        .map(async (fileName) => {
          const id = fileName.replace(/\.md$/, '');
          return getPostData(id);
        })
    );

    // Filter out any null values and sort by date
    const validPosts = allPostsData.filter((post): post is PostData => post !== null);
    return validPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (error) {
    console.error('Error in getAllPosts:', error);
    return [];
  }
}

// Export all necessary functions
export {
  getSortedPostsData,
  getPostData,
  getAllPostIds,
  getAllPosts  // Fixed: Now properly exported
};