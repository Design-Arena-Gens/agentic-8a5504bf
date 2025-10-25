'use client'

import { useState } from 'react'
import styles from './contact.module.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would send data to a server
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        budget: '',
        message: ''
      })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className={styles.contactPage}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <h1>Get In Touch</h1>
          <p>Let's discuss your home remodeling project</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section">
        <div className="container">
          <div className={styles.contactGrid}>
            {/* Contact Information */}
            <div className={styles.contactInfo}>
              <h2>Contact Information</h2>
              <p className={styles.intro}>
                Ready to transform your home? Reach out to us today for a free consultation and quote.
              </p>

              <div className={styles.infoBlock}>
                <div className={styles.infoIcon}>📞</div>
                <div>
                  <h4>Phone</h4>
                  <p>(555) 123-4567</p>
                  <p className={styles.subtext}>Mon-Fri: 8am-6pm, Sat: 9am-4pm</p>
                </div>
              </div>

              <div className={styles.infoBlock}>
                <div className={styles.infoIcon}>📧</div>
                <div>
                  <h4>Email</h4>
                  <p>info@eliteremodeling.com</p>
                  <p className={styles.subtext}>We respond within 24 hours</p>
                </div>
              </div>

              <div className={styles.infoBlock}>
                <div className={styles.infoIcon}>📍</div>
                <div>
                  <h4>Office Location</h4>
                  <p>123 Main Street</p>
                  <p>Springfield, ST 12345</p>
                  <p className={styles.subtext}>By appointment only</p>
                </div>
              </div>

              <div className={styles.infoBlock}>
                <div className={styles.infoIcon}>🏆</div>
                <div>
                  <h4>Credentials</h4>
                  <p>Licensed & Insured</p>
                  <p>License #: 123456</p>
                  <p className={styles.subtext}>BBB Accredited A+ Rating</p>
                </div>
              </div>

              <div className={styles.socialLinks}>
                <a href="#" aria-label="Facebook">📘</a>
                <a href="#" aria-label="Instagram">📷</a>
                <a href="#" aria-label="Twitter">🐦</a>
                <a href="#" aria-label="LinkedIn">💼</a>
              </div>
            </div>

            {/* Contact Form */}
            <div className={styles.formContainer}>
              <h2>Request a Free Consultation</h2>
              {submitted ? (
                <div className={styles.successMessage}>
                  <div className={styles.successIcon}>✓</div>
                  <h3>Thank You!</h3>
                  <p>We've received your message and will contact you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.contactForm}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="service">Service Interested In *</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a service...</option>
                      <option value="kitchen">Kitchen Remodeling</option>
                      <option value="bathroom">Bathroom Renovation</option>
                      <option value="basement">Basement Finishing</option>
                      <option value="addition">Home Addition</option>
                      <option value="design">Interior Design</option>
                      <option value="carpentry">Custom Carpentry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="budget">Estimated Budget</label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      <option value="">Select a range...</option>
                      <option value="under25k">Under $25,000</option>
                      <option value="25k-50k">$25,000 - $50,000</option>
                      <option value="50k-75k">$50,000 - $75,000</option>
                      <option value="75k-100k">$75,000 - $100,000</option>
                      <option value="over100k">Over $100,000</option>
                      <option value="notSure">Not Sure Yet</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="message">Project Details *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us about your project, timeline, and any specific requirements..."
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
                    Send Message
                  </button>

                  <p className={styles.formNote}>
                    * Required fields. We respect your privacy and never share your information.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.faqSection}>
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <div className={styles.faqGrid}>
            <div className={styles.faq}>
              <h4>How long does a typical project take?</h4>
              <p>Project timelines vary based on scope. A bathroom renovation typically takes 2-3 weeks, while a full kitchen remodel can take 6-8 weeks. We'll provide a detailed timeline during consultation.</p>
            </div>
            <div className={styles.faq}>
              <h4>Do you provide financing options?</h4>
              <p>Yes! We work with several financing partners to offer flexible payment plans for qualified homeowners. Ask us about current promotional rates.</p>
            </div>
            <div className={styles.faq}>
              <h4>Are you licensed and insured?</h4>
              <p>Absolutely. We are fully licensed, bonded, and insured. Our license number is 123456, and we carry comprehensive liability and workers' compensation insurance.</p>
            </div>
            <div className={styles.faq}>
              <h4>What areas do you serve?</h4>
              <p>We serve Springfield and surrounding areas within a 50-mile radius. Contact us to confirm service availability in your location.</p>
            </div>
            <div className={styles.faq}>
              <h4>Do I need to be home during construction?</h4>
              <p>Not necessarily. Many clients work during the day while we complete projects. We'll establish a schedule and communication plan that works for your lifestyle.</p>
            </div>
            <div className={styles.faq}>
              <h4>What is your warranty policy?</h4>
              <p>We provide a 5-year workmanship warranty on all projects. Materials are covered by manufacturer warranties, which we help you manage and maintain.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
