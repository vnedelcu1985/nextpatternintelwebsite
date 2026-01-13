import { useState } from 'react'
import Header from '../components/Header'

const OksanaPage = () => {
  const [shareSuccess, setShareSuccess] = useState(false)

  const phone = '16137908500'
  const phoneFormatted = '(613) 790-8500'
  const email = 'oksana@nextpatternintel.com'
  const website = 'nextpatternintel.com'
  const linkedIn = 'https://www.linkedin.com/company/next-pattern-intel/'
  const profileImage = '/oksana-team.png'
  const jobTitle = 'Strategic Design Leader'

  const handleCall = () => {
    window.location.href = `tel:${phone}`
  }

  const handleEmail = () => {
    window.location.href = `mailto:${email}`
  }

  const handleDownloadVCard = () => {
    const link = document.createElement('a')
    link.href = '/Oksana Niedzielski.vcf'
    link.download = 'oksana_niedzielski.vcf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Oksana Niedzielski - Contact',
          text: 'Connect with Oksana Niedzielski from Next Pattern Intel',
          url: window.location.href,
        })
      } catch (error) {
        // User cancelled or error occurred
        console.log('Error sharing:', error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      setShareSuccess(true)
      setTimeout(() => setShareSuccess(false), 2000)
    }
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 font-display text-gray-800 dark:text-gray-200 min-h-screen">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dark Header Section */}
        <div className="bg-gray-800 dark:bg-gray-900 rounded-t-xl shadow-lg mb-0 pb-8 pt-12 px-6 sm:px-8">
          <div className="flex flex-col items-center">
            {/* Profile Picture */}
            <div
              className="w-32 h-32 rounded-full bg-cover bg-center shadow-xl mb-6 border-4 border-white/20"
              style={{ backgroundImage: `url("${profileImage}")` }}
            ></div>
            
            {/* Name */}
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8 text-center">
              Oksana Niedzielski
            </h1>
            
            {/* Call and Email Buttons */}
            <div className="flex items-center gap-6">
              <button
                onClick={handleCall}
                className="flex flex-col items-center gap-2 text-white hover:text-primary transition-colors group cursor-pointer"
                aria-label="Call"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors group-hover:bg-primary/20">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <span className="text-sm font-medium">CALL</span>
              </button>
              
              <div className="w-px h-12 bg-white/20"></div>
              
              <button
                onClick={handleEmail}
                className="flex flex-col items-center gap-2 text-white hover:text-primary transition-colors group cursor-pointer"
                aria-label="Email"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors group-hover:bg-primary/20">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <span className="text-sm font-medium">EMAIL</span>
              </button>
            </div>
          </div>
        </div>

        {/* White Content Section */}
        <div className="bg-white dark:bg-gray-800 rounded-b-xl shadow-lg px-6 sm:px-8 py-8">
          <div className="space-y-6">
            {/* Mobile */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-5 h-5 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div>
                <a
                  href={`tel:${phone}`}
                  className="text-lg font-semibold text-gray-900 dark:text-white hover:text-primary transition-colors"
                >
                  {phoneFormatted}
                </a>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Mobile</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-5 h-5 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <a
                  href={`mailto:${email}`}
                  className="text-lg font-semibold text-gray-900 dark:text-white hover:text-primary transition-colors"
                >
                  {email}
                </a>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Email</p>
              </div>
            </div>

            {/* Company */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-5 h-5 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  Next Pattern Intel
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{jobTitle}</p>
              </div>
            </div>

            {/* Website */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-5 h-5 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                  />
                </svg>
              </div>
              <div>
                <a
                  href={`https://${website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-gray-900 dark:text-white hover:text-primary transition-colors"
                >
                  {website}
                </a>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Website</p>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-5 h-5 text-primary"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Social Media</p>
                <a
                  href={linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gray-900 dark:text-white hover:text-primary transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                    <span className="text-white font-bold text-xs">in</span>
                  </div>
                  <span className="text-lg font-semibold">LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-6 border-t border-gray-200 dark:border-gray-700 space-y-4">
              {/* Download VCard Button */}
              <button
                onClick={handleDownloadVCard}
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 px-6 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-3 cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                <span>DOWNLOAD VCARD</span>
              </button>

              {/* Share Button */}
              <button
                onClick={handleShare}
                className="w-full bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-bold py-4 px-6 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-3 border border-gray-200 dark:border-gray-600 cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                  />
                </svg>
                <span>{shareSuccess ? 'LINK COPIED!' : 'SHARE THIS PAGE'}</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default OksanaPage

