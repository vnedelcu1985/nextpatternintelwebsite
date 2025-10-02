import Header from '../components/Header'
import Button from '../components/Button'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { blogPosts } from '../data/blogPosts'

const BlogPage = () => {
  const [showAllArticles, setShowAllArticles] = useState(false)
  const featuredPosts = blogPosts.filter(post => post.featured)

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 font-display text-gray-800 dark:text-gray-200">
      <Header />
      
      <main className="flex-grow">
        <div className="container mx-auto px-6 py-16">
          <div className="max-w-6xl mx-auto">
            {/* Header Section */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-gray-900 dark:text-white">
                Blog & Events
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Connecting people and ideas through insightful articles and engaging events.
              </p>
            </div>

            {/* Latest Articles Section */}
            <section className="mb-20">
              <h3 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
                Latest Articles
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredPosts.map((post, index) => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.id}`}
                    className="block bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 stagger-in group"
                    style={{ animationDelay: `${0.1 + index * 0.1}s` }}
                  >
                    <div
                      className="w-full h-48 bg-cover bg-center"
                      style={{ backgroundImage: `url('${post.image}')` }}
                    ></div>
                    <div className="p-6">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                          {post.category}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {post.readTime}
                        </span>
                      </div>
                      <h4 className="text-lg font-bold mb-2 text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                        {post.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>{post.author}</span>
                        <span>{new Date(post.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric' 
                        })}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-12 text-center">
                <Button 
                  size="large" 
                  className="shadow-lg hover:shadow-xl transition-all hover:scale-105"
                  onClick={() => setShowAllArticles(true)}
                >
                  View All Articles
                </Button>
              </div>
            </section>

            {/* All Articles Section */}
            {showAllArticles && (
              <section>
                <h3 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
                  All Articles
                </h3>
                <div className="grid gap-6">
                {blogPosts.map((post, index) => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.id}`}
                    className="block bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 stagger-in group"
                    style={{ animationDelay: `${0.1 + (featuredPosts.length + index) * 0.1}s` }}
                  >
                    <div className="flex flex-col md:flex-row gap-6">
                      <div
                        className="w-full md:w-48 h-32 md:h-24 bg-cover bg-center rounded-lg flex-shrink-0"
                        style={{ backgroundImage: `url('${post.image}')` }}
                      ></div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-4 mb-2">
                          <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                            {post.category}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {post.readTime}
                          </span>
                        </div>
                        <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                          {post.title}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400 mb-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                          <span>{post.author}</span>
                          <span>{new Date(post.date).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'short', 
                            day: 'numeric' 
                          })}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-6 py-8 text-center text-sm text-gray-600 dark:text-gray-400">
          © 2024 Next Pattern. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default BlogPage