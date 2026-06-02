import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Script from 'next/script';
import { fetchAllBlogPosts, fetchBlogPost } from '@lib/server/markdown-server';
import BlogPostContent from './BlogPostContent';

// Generate static params at build time
export async function generateStaticParams() {
  try {
    const posts = await fetchAllBlogPosts();
    return posts.map((post) => ({
      slug: post.id,
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  try {
    const { slug } = await params;
    const post = await fetchBlogPost(slug);
    
    if (!post) {
      return {
        title: 'Post Not Found',
        description: 'The requested blog post could not be found.',
      };
    }
    
    // Safe access with fallback values
    const title = post.title || 'Untitled Post';
    const description = post.description || post.excerpt || title;
    const excerpt = post.excerpt || title;
    const date = post.date || '';
    const authorName = post.author?.name || 'Unknown Author';
    const authorTitle = post.author?.title || '';
    const authorBio = post.author?.bio || '';
    const authorAvatar = post.author?.avatar;
    const keywords = post.keywords || [post.category];
    const canonicalUrl = post.canonical || `https://shadhanaoccultworld.com/blog/${slug}`;
    const featuredImage = post.image || authorAvatar;

    return {
      title: `${title} | Shadhana Occult World`,
      description: description,
      keywords: Array.isArray(keywords) ? keywords : [keywords],
      alternates: {
        canonical: canonicalUrl,
      },
      authors: [{
        name: authorName,
        url: authorTitle ? undefined : undefined, // Could add author page URL later
      }],
      openGraph: {
        title: title,
        description: description,
        url: canonicalUrl,
        type: 'article',
        publishedTime: date,
        modifiedTime: date,
        authors: [authorName],
        tags: Array.isArray(keywords) ? keywords : [keywords],
        images: featuredImage ? [{
          url: featuredImage,
          alt: title,
          width: 1200,
          height: 630,
        }] : [],
        siteName: 'Shadhana Occult World',
      },
      twitter: {
        card: 'summary_large_image',
        title: title,
        description: description,
        images: featuredImage ? [featuredImage] : [],
        creator: '@shadhanaoccult', // Add if you have Twitter
      },
      other: {
        'article:author': authorName,
        'article:published_time': date,
        'article:modified_time': date,
        'article:section': post.category,
        'article:tag': Array.isArray(keywords) ? keywords.join(',') : keywords,
      },
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Blog Post',
      description: 'Read this interesting blog post',
    };
  }
}

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  try {
    const { slug } = await params;
    const post = await fetchBlogPost(slug);
    
    if (!post) {
      notFound();
    }
    
    // Generate structured data for the blog post
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.excerpt,
      "datePublished": post.date,
      "dateModified": post.date,
      "author": {
        "@type": "Person",
        "name": post.author?.name || "Unknown Author",
        "image": post.author?.avatar,
      },
      "publisher": {
        "@type": "Organization",
        "name": "Shadhana Occult World",
        "logo": {
          "@type": "ImageObject",
          "url": "https://shadhanaoccultworld.com/images/logo_new.jpeg"
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://shadhanaoccultworld.com/blog/${slug}`
      },
      "articleSection": post.category,
      "keywords": post.category,
    };
    
    return (
      <>
        <Script
          id={`blog-post-schema-${slug}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
          strategy="beforeInteractive"
        />
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <BlogPostContent post={post} />
          </div>
        </div>
      </>
    );
  } catch (error) {
    console.error('Error loading blog post:', error);
    notFound();
  }
}