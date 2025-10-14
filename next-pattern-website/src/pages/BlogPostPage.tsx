import React from 'react'
import { useParams, Link } from 'react-router-dom'
import Header from '../components/Header'
import Button from '../components/Button'
import SEO from '../components/SEO'
import { blogPosts } from '../data/blogPosts'

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>()
  const post = blogPosts.find(p => p.id === slug)

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post?.title,
          text: post?.excerpt,
          url: window.location.href,
        })
      } catch (error) {
        console.log('Error sharing:', error)
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  if (!post) {
    return (
      <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-200">
        <Header />
        <main className="flex-grow">
          <div className="container mx-auto px-6 py-16">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Post Not Found</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                The blog post you're looking for doesn't exist.
              </p>
              <Link to="/blog">
                <Button>Back to Blog</Button>
              </Link>
            </div>
          </div>
        </main>
      </div>
    )
  }

  const formatContent = (content: string) => {
    const paragraphs = content.split('\n\n')
    const elements: React.JSX.Element[] = []
    
    paragraphs.forEach((paragraph, index) => {
      // Check if this paragraph contains bullet points
      if (paragraph.includes('* ') && paragraph.split('\n').some(line => line.trim().startsWith('* '))) {
        // Handle bullet points
        const lines = paragraph.split('\n')
        const bulletItems: string[] = []
        let currentText = ''
        
        lines.forEach(line => {
          const trimmedLine = line.trim()
          if (trimmedLine.startsWith('* ')) {
            if (currentText) {
              bulletItems.push(currentText)
            }
            currentText = trimmedLine.substring(2) // Remove '* ' prefix
          } else if (trimmedLine) {
            // This is a continuation of the previous bullet point
            currentText += ' ' + trimmedLine
          }
        })
        
        if (currentText) {
          bulletItems.push(currentText)
        }
        
        if (bulletItems.length > 0) {
          elements.push(
            <ul key={index} className="mb-4 list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              {bulletItems.map((item, i) => (
                <li key={i} className="leading-relaxed">
                  {formatBoldText(item)}
                </li>
              ))}
            </ul>
          )
        }
      } else {
        // Handle regular paragraphs with bold text
        elements.push(
          <p key={index} className="mb-4 leading-relaxed text-gray-700 dark:text-gray-300">
            {formatBoldText(paragraph)}
          </p>
        )
      }
    })
    
    return elements
  }

  const formatBoldText = (text: string) => {
    const parts = text.split(/(\*\*[\w\s:,&\-—?!"']+\*\*)/g)
    
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-semibold text-gray-900 dark:text-white">
            {part.slice(2, -2)}
          </strong>
        )
      }
      return part
    })
  }

  return (
    <>
      <SEO 
        title={`${post?.title} | Next Pattern Blog`}
        description={post?.excerpt}
        keywords={`${post?.category.toLowerCase()}, consulting, strategy, leadership, Next Pattern`}
        url={`/blog/${post?.id}`}
        type="article"
      />
      <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-200">
      <Header />
      
      <main className="flex-grow">
        <div className="container mx-auto px-6 py-16">
          <div className="max-w-4xl mx-auto">
            {/* Back to Blog */}
            <div className="mb-8">
              <Link 
                to="/blog" 
                className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Blog
              </Link>
            </div>

            {/* Article Header */}
            <header className="mb-12">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {post.readTime}
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-gray-900 dark:text-white leading-tight">
                {post.title}
              </h1>
              
              <div className="flex items-center justify-between border-t border-b border-gray-200 dark:border-gray-800 py-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {post.author.split(' ').map(name => name[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{post.author}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
                
                <div className="hidden md:flex items-center gap-4">
                  <Button variant="secondary" size="small" onClick={handleShare}>
                    Share
                  </Button>
                </div>
              </div>
            </header>

            {/* Featured Image */}
            <div
              className="w-full h-64 md:layout-80 bg-cover bg-center rounded-lg mb-12"
              style={{ backgroundImage: `url('${post.image}')` }}
            ></div>

            {/* Article Content */}
            <article className="prose prose-lg max-w-none mb-12">
              <div className="space-y-6">
                {formatContent(post.content)}
              </div>
            </article>

            {/* Article Footer */}
            <footer className="border-t border-gray-200 dark:border-gray-800 pt-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">About the Author</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {post.author} brings deep expertise in strategy and organizational development to help leaders navigate complex challenges.
                  </p>
                </div>
                
              </div>
            </footer>

            {/* Related Articles */}
            <section className="mt-16">
              <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">More Articles</h3>
              <div className="grid md:grid-cols-2 gap-8">
                {blogPosts
                  .filter(p => p.id !== post.id && p.category === post.category)
                  .slice(0, 2)
                  .map((relatedPost) => (
                    <Link
                      key={relatedPost.id}
                      to={`/blog/${relatedPost.id}`}
                      className="block bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                    >
                      <div
                        className="w-full h-40 bg-cover bg-center"
                        style={{ backgroundImage: `url('${relatedPost.image}')` }}
                      ></div>
                      <div className="p-6">
                        <div className="flex items-center gap-4 mb-2">
                          <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                            {relatedPost.category}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {relatedPost.readTime}
                          </span>
                        </div>
                        <h4 className="text-lg font-bold mb-2 text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                          {relatedPost.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {relatedPost.excerpt.substring(0, 120)}...
                        </p>
                      </div>
                    </Link>
                  ))}
              </div>
            </section>
          </div>
        </div>
      </main>
      </div>
    </>
  )
}

export default BlogPostPage
