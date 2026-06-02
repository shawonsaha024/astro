import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

// This route is statically generated at build time
export const dynamic = 'force-static';
export const revalidate = 3600; // Revalidate every hour

async function getSortedPostsData() {
  const postsDir = path.join(process.cwd(), 'content/blog');
  const filenames = await fs.readdir(postsDir);
  
  const allPostsData = await Promise.all(
    filenames.map(async (filename) => {
      const id = filename.replace(/\.md$/, '');
      const fullPath = path.join(postsDir, filename);
      const fileContents = await fs.readFile(fullPath, 'utf8');
      
      // Parse metadata from the markdown file
      const metadataMatch = fileContents.match(/^---\n([\s\S]*?)\n---/);
      if (!metadataMatch) {
        throw new Error(`Could not parse metadata for ${filename}`);
      }
      
      const metadata = metadataMatch[1].split('\n').reduce((acc, line) => {
        const [key, ...value] = line.split(':');
        if (key && value) {
          acc[key.trim()] = value.join(':').trim().replace(/^['"]|['"]$/g, '');
        }
        return acc;
      }, {} as Record<string, string>);
      
      return {
        id,
        title: metadata.title || 'Untitled',
        date: metadata.date || '',
        formattedDate: metadata.date ? new Date(metadata.date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }) : '',
        readTime: metadata.readTime || '5 min read',
        category: metadata.category || 'Uncategorized',
        excerpt: metadata.excerpt || '',
        author: {
          name: metadata.author || 'Anonymous',
          title: metadata.authorTitle || 'Astrology Enthusiast',
          bio: metadata.authorBio,
          avatar: metadata.authorAvatar || '/images/default-avatar.png',
        },
      };
    })
  );
  
  // Sort posts by date
  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

export async function GET() {
  try {
    const posts = await getSortedPostsData();
    return NextResponse.json(posts);
  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch posts',
        message: error instanceof Error ? error.message : 'An unknown error occurred',
      },
      { status: 500 }
    );
  }
}
