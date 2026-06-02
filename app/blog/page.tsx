import Link from 'next/link';
import Image from 'next/image';
import { fetchAllBlogPosts } from '@lib/server/markdown-server';
import { PostBase } from '@lib/types/blog';

export const revalidate = 86400; // Revalidate every 24 hours

export default async function BlogPage() {
  let posts: PostBase[] = [];
  let error = null;
  
  try {
    posts = await fetchAllBlogPosts();
  } catch (err) {
    console.error('Error loading blog posts:', err);
    error = 'Failed to load blog posts. Please try again later.';
  }

  // Show error message if there was an error
  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 w-full text-center">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
          <h3 className="text-lg font-medium text-red-800 dark:text-red-200">Error loading posts</h3>
          <p className="mt-2 text-red-700 dark:text-red-300">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Show empty state if no posts are found
  // Show empty state if no posts are found
  if (posts.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 w-full text-center">
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
          <h3 className="text-lg font-medium text-yellow-800 dark:text-yellow-200">No posts found</h3>
          <p className="mt-2 text-yellow-700 dark:text-yellow-300">Check back later for new blog posts!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 w-full">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-indigo-800 dark:text-indigo-200 mb-4">Celestial Insights</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">Insights, guidance, and cosmic wisdom</p>
      </header>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link 
            key={post.id}
            href={`/blog/${post.id}`}
            className="block group hover:scale-105 transition-transform duration-200"
          >
            <article className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg h-full flex flex-col hover:shadow-xl transition-shadow duration-200">
              <div className="p-6 flex-grow">
                <span className="inline-block px-3 py-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900 rounded-full mb-3">
                  {post.category}
                </span>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
                  {post.excerpt || 'Read more...'}
                </p>
                <div className="flex items-center mt-4 text-sm text-gray-500 dark:text-gray-400">
                  <span>{post.formattedDate}</span>
                  <span className="mx-2">•</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
              <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-100 dark:border-gray-600">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Image 
                      className="h-10 w-10 rounded-full" 
                      src={post.author.avatar} 
                      alt={post.author.name} 
                      width={40}
                      height={40}
                    />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {post.author.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {post.author.title}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
