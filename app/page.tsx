import Link from 'next/link'
import styles from './page.module.css'

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}>
          <div className="container">
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle}>Transform Your Home Into Your Dream Space</h1>
              <p className={styles.heroSubtitle}>
                Professional remodeling services with over 20 years of experience. 
                From kitchens to full home renovations, we bring your vision to life.
              </p>
              <div className={styles.heroButtons}>
                <Link href="/contact" className="btn btn-primary">
                  Get Free Quote
                </Link>
                <Link href="/gallery" className="btn btn-outline">
                  View Our Work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section" style={{backgroundColor: 'var(--light-color)'}}>
        <div className="container">
          <div className="section-title">
            <h2>Our Services</h2>
            <p>Comprehensive home remodeling solutions tailored to your needs</p>
          </div>
          <div className={styles.servicesGrid}>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>🏠</div>
              <h3>Kitchen Remodeling</h3>
              <p>Transform your kitchen into a functional and beautiful space with custom cabinets, countertops, and modern appliances.</p>
              <Link href="/services#kitchen" className={styles.serviceLink}>Learn More →</Link>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>🛁</div>
              <h3>Bathroom Renovation</h3>
              <p>Create a spa-like retreat with elegant fixtures, tile work, and smart storage solutions that maximize space.</p>
              <Link href="/services#bathroom" className={styles.serviceLink}>Learn More →</Link>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>🔨</div>
              <h3>Basement Finishing</h3>
              <p>Unlock the potential of your basement with expert finishing that adds valuable living space to your home.</p>
              <Link href="/services#basement" className={styles.serviceLink}>Learn More →</Link>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>🏗️</div>
              <h3>Home Additions</h3>
              <p>Expand your living space with expertly designed and built additions that blend seamlessly with your home.</p>
              <Link href="/services#additions" className={styles.serviceLink}>Learn More →</Link>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>🎨</div>
              <h3>Interior Design</h3>
              <p>Professional design consultation to ensure every detail reflects your style and enhances functionality.</p>
              <Link href="/services#design" className={styles.serviceLink}>Learn More →</Link>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>🪟</div>
              <h3>Custom Carpentry</h3>
              <p>Handcrafted built-ins, shelving, and woodwork that add character and value to your home.</p>
              <Link href="/services#carpentry" className={styles.serviceLink}>Learn More →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Why Choose Elite Home Remodeling</h2>
            <p>Excellence in every project, every time</p>
          </div>
          <div className={styles.featuresGrid}>
            <div className={styles.feature}>
              <div className={styles.featureNumber}>20+</div>
              <h4>Years Experience</h4>
              <p>Two decades of delivering exceptional results</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureNumber}>500+</div>
              <h4>Projects Completed</h4>
              <p>Hundreds of satisfied homeowners</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureNumber}>100%</div>
              <h4>Licensed & Insured</h4>
              <p>Full protection for your peace of mind</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureNumber}>5★</div>
              <h4>Customer Rating</h4>
              <p>Consistently top-rated service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section" style={{backgroundColor: 'var(--light-color)'}}>
        <div className="container">
          <div className="section-title">
            <h2>Our Process</h2>
            <p>Simple steps to your dream home renovation</p>
          </div>
          <div className={styles.processGrid}>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>1</div>
              <h4>Consultation</h4>
              <p>We meet to discuss your vision, budget, and timeline</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>2</div>
              <h4>Design & Plan</h4>
              <p>Our team creates detailed plans and 3D renderings</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>3</div>
              <h4>Build</h4>
              <p>Expert craftsmen bring your project to life</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>4</div>
              <h4>Final Walk-through</h4>
              <p>We ensure every detail meets your expectations</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaContent}>
            <h2>Ready to Start Your Project?</h2>
            <p>Get a free consultation and quote today. Let's bring your vision to life!</p>
            <Link href="/contact" className="btn btn-secondary">
              Schedule Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
