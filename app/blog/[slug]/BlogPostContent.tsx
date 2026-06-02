'use client';

import { useEffect, useState } from 'react';
import { PostData } from '@lib/types/blog';
import './blog-styles.css';

interface BlogPostContentProps {
  post: PostData;
}

interface TocItem {
  id: string;
  text: string;
  level: number;
}

export default function BlogPostContent({ post }: BlogPostContentProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [tocItems, setTocItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    setIsMounted(true);

    // Generate table of contents from headings ONLY within the blog content
    const blogContent = document.querySelector('.blog-content');
    if (!blogContent) return;

    const headings = blogContent.querySelectorAll('h2, h3, h4');
    const tocData: TocItem[] = [];

    headings.forEach((heading) => {
      const level = parseInt(heading.tagName.charAt(1));
      const text = heading.textContent || '';
      const id = heading.id || text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');

      if (id && text) {
        tocData.push({ id, text, level });
        if (!heading.id) {
          heading.id = id;
        }
      }
    });

    setTocItems(tocData);

    // Intersection Observer for active section highlighting
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px' }
    );

    headings.forEach((heading) => {
      if (heading.id) {
        observer.observe(heading);
      }
    });

    return () => observer.disconnect();
  }, [post.htmlContent]);

  if (!isMounted) {
    // Simple loading state that matches the page layout
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
        <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded mt-8"></div>
      </div>
    );
  }

  // Format the date for display
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Table of Contents - Show only if there are items */}
      {tocItems.length > 0 && (
        <aside className="fixed right-4 top-24 w-64 hidden xl:block">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Table of Contents</h3>
            <nav className="space-y-1">
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`block text-sm py-1 px-2 rounded transition-colors ${
                    activeId === item.id
                      ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                      : 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400'
                  }`}
                  style={{ paddingLeft: `${(item.level - 2) * 1}rem` }}
                >
                  {item.text}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      )}

      <article className={`${tocItems.length > 0 ? 'xl:mr-72' : ''} max-w-4xl mx-auto`}>
        <header className="mb-8">
          <span className="inline-block px-3 py-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mb-4">
            {post.category}
          </span>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {post.title}
          </h1>
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-6">
            <span>{formattedDate}</span>
            <span className="mx-2">•</span>
            <span>{post.readTime}</span>
          </div>
          {post.description && (
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              {post.description}
            </p>
          )}
        </header>

        <div className="prose prose-indigo dark:prose-invert max-w-none">
          <div
            className="blog-content"
            dangerouslySetInnerHTML={{
              __html: post.htmlContent
                // Wrap tables in a container for horizontal scrolling
                .replace(/<table([^>]*)>/g, '<div class="table-container"><table$1>')
                .replace(/<\/table>/g, '</table></div>')
                // Clean up any existing table classes that might interfere
                .replace(/<table class="[^"]*"/g, '<table')
                .replace(/<thead class="[^"]*"/g, '<thead>')
                .replace(/<tr class="[^"]*"/g, '<tr>')
                .replace(/<th class="[^"]*"/g, '<th>')
                .replace(/<td class="[^"]*"/g, '<td>')
                // Other element styles
                .replace(/<h2/g, '<h2 class="text-2xl font-bold mt-8 mb-4 text-gray-900 dark:text-white scroll-mt-20"')
                .replace(/<h3/g, '<h3 class="text-xl font-bold mt-6 mb-3 text-gray-900 dark:text-white scroll-mt-20"')
                .replace(/<h4/g, '<h4 class="text-lg font-semibold mt-4 mb-2 text-gray-900 dark:text-white scroll-mt-20"')
                .replace(/<p/g, '<p class="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed"')
                .replace(/<ul/g, '<ul class="list-disc pl-6 space-y-2 mb-4"')
                .replace(/<ol/g, '<ol class="list-decimal pl-6 space-y-2 mb-4"')
                .replace(/<a/g, '<a class="text-indigo-600 dark:text-indigo-400 hover:underline"')
                .replace(/<blockquote/g, '<blockquote class="border-l-4 border-indigo-500 pl-4 italic bg-gray-50 dark:bg-gray-800 p-4 rounded-r my-6"')
                .replace(/<code>/g, '<code class="bg-gray-100 dark:bg-gray-700 text-sm p-1 rounded">')
                .replace(/<pre/g, '<pre class="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto my-6"')
                .replace(/<img/g, '<img class="rounded-lg shadow-lg my-6 mx-auto"')
            }}
          />
        </div>

        {/* Related Posts Section */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Related Articles</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Related posts would be dynamically generated here */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
              <span className="inline-block px-2 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/30 rounded mb-3">
                {post.category}
              </span>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                <a href="/blog">Explore More {post.category} Articles</a>
              </h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Discover more insights about {post.category.toLowerCase()} and deepen your understanding.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
              <span className="inline-block px-2 py-1 text-xs font-semibold text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 rounded mb-3">
                Consultation
              </span>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                <a href="/pricing">Book a Personal Consultation</a>
              </h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Get personalized guidance and answers to your specific questions.
              </p>
            </div>
          </div>
        </div>

        <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-12 h-12 rounded-full mr-4"
              width={48}
              height={48}
            />
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white">
                {post.author.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {post.author.title}
              </p>
              {post.author.bio && (
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                  {post.author.bio}
                </p>
              )}
            </div>
          </div>
        </footer>

        <style jsx>{`
          .table-container {
            width: 100%;
            overflow-x: auto;
            margin: 1.5rem 0;
          }

          .table-container table {
            width: 100%;
            border-collapse: collapse;
          }

          .table-container th,
          .table-container td {
            padding: 0.75rem 1rem;
            border: 1px solid #e5e7eb;
            text-align: left;
          }

          .table-container th {
            background-color: #f9fafb;
            font-weight: 600;
          }

          @media (prefers-color-scheme: dark) {
            .table-container th,
            .table-container td {
              border-color: #374151;
            }

            .table-container th {
              background-color: #1f2937;
            }
          }
        `}</style>
      </article>
    </div>
  );
}
