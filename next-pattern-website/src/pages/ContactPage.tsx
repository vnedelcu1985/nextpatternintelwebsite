import { useState } from 'react'
import Header from '../components/Header'
import { useI18n } from '../context/I18nContext'

const ContactPage = () => {
  const { translateText } = useI18n()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    // Simulate form submission timing for better UX
    setTimeout(async () => {
      try {
        // Create FormData and submit to Netlify Forms
        const payload = new FormData()
    
        // Add Netlify form fields
        payload.append('form-name', 'contact')
        payload.append('name', formData.name.trim())
        payload.append('email', formData.email.trim())
        payload.append('phone', formData.phone.trim())
        payload.append('organization', formData.organization.trim())
        payload.append('message', formData.message.trim())

        const response = await fetch(`${window.location.pathname}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(payload as any).toString(),
        })

        // Check if submission was successful (Netlify Forms returns 200 or 302)
        if (response.ok || response.type === 'opaqueredirect') {
          setSubmitStatus('success')
          setFormData({ name: '', email: '', phone: '', organization: '', message: '' })
        } else {
          throw new Error('Form submission failed')
        }
      } catch (error) {
        console.error('Form submission error:', error)
        setSubmitStatus('error')
      } finally {
        setIsSubmitting(false)
      }
    }, 1000) // 1 second delay to show "sending" state
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 font-display text-gray-800 dark:text-gray-200">
      <Header />
      
      <main className="flex-grow py-12 md:py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Left Section - Contact Info */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                {translateText('contact.title')}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                {translateText('contact.subtitle')}
              </p>
              <div>
                <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {translateText('contact.email.label')}
                </h2>
                <a 
                  className="text-lg font-medium text-primary hover:text-primary/80 transition-colors" 
                  href="mailto:info@nextpatternintel.com"
                >
                  {translateText('contact.email.address')}
                </a>
              </div>
            </div>

            {/* Right Section - Contact Form */}
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
              {/* Status Messages */}
                  {submitStatus === 'success' && (
                <div className="mb-6 p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                  <p className="text-sm text-green-800 dark:text-green-200">
                    ✅ {translateText('contact.form.success')}
                  </p>
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="mb-6 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                  <p className="text-sm text-red-800 dark:text-red-200">
                    ❌ There was an error submitting the form. Please try again or contact us directly.
                  </p>
                </div>
              )}

              <form 
                name="contact" 
                method="POST" 
                data-netlify="true" 
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit} 
                className="space-y-6"
              >
                {/* Hidden field for Netlify Forms */}
                <input type="hidden" name="form-name" value="contact" />
                
                {/* Honeypot field for spam protection */}
                <div style={{ display: 'none' }}>
                  <label>
                    Don't fill this out if you're human: 
                    <input name="bot-field" />
                  </label>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="name">
                    {translateText('contact.form.name')}
                  </label>
                  <div className="mt-1">
                    <input
                      autoComplete="name"
                      className="block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 shadow-sm focus:border-primary focus:ring-primary sm:text-sm px-3 py-2 text-gray-900 dark:text-white"
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="email">
                    {translateText('contact.form.email')}
                  </label>
                  <div className="mt-1">
                    <input
                      autoComplete="email"
                      className="block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 shadow-sm focus:border-primary focus:ring-primary sm:text-sm px-3 py-2 text-gray-900 dark:text-white"
                      id="email"
                      name="email"
                      required
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="phone">
                    {translateText('contact.form.phone')}
                  </label>
                  <div className="mt-1">
                    <input
                      autoComplete="tel"
                      className="block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 shadow-sm focus:border-primary focus:ring-primary sm:text-sm px-3 py-2 text-gray-900 dark:text-white"
                      id="phone"
                      name="phone"
                      type="text"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="organization">
                    {translateText('contact.form.organization')}
                  </label>
                  <div className="mt-1">
                    <input
                      autoComplete="organization"
                      className="block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 shadow-sm focus:border-primary focus:ring-primary sm:text-sm px-3 py-2 text-gray-900 dark:text-white"
                      id="organization"
                      name="organization"
                      type="text"
                      value={formData.organization}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="message">
                    {translateText('contact.form.message')}
                  </label>
                  <div className="mt-1">
                    <textarea
                      className="block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 shadow-sm focus:border-primary focus:ring-primary sm:text-sm px-3 py-2 text-gray-900 dark:text-white"
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                    ></textarea>
                  </div>
                </div>

                <div>
                  <button
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : translateText('contact.form.submit')}
                  </button>
                  
                  {/* Show loading state while form processes */}
                  {isSubmitting && (
                    <div className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Please wait, your message is being sent...
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default ContactPage
