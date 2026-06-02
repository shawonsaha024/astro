import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

// This route is statically generated at build time
export const dynamic = 'force-static';

export async function GET() {
  try {
    const postsDir = path.join(process.cwd(), 'content/blog');
    const filenames = await fs.readdir(postsDir);
    
    // Filter out non-markdown files and extract slugs
    const slugs = filenames
      .filter(filename => filename.endsWith('.md'))
      .map(filename => ({
        slug: filename.replace(/\.md$/, '')
      }));
    
    return NextResponse.json(slugs);
  } catch (error) {
    console.error('Error fetching blog post slugs:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch post slugs',
        message: error instanceof Error ? error.message : 'An unknown error occurred',
      },
      { status: 500 }
    );
  }
}
