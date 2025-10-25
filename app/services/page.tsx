import styles from './services.module.css'
import Link from 'next/link'

export const metadata = {
  title: 'Our Services - Elite Home Remodeling',
  description: 'Professional home remodeling services including kitchen renovation, bathroom remodeling, basement finishing, and more.',
}

export default function Services() {
  return (
    <div className={styles.servicesPage}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <h1>Our Remodeling Services</h1>
          <p>Expert craftsmanship for every room in your home</p>
        </div>
      </section>

      {/* Services Detail */}
      <div className="container">
        <section id="kitchen" className={styles.serviceDetail}>
          <div className={styles.serviceContent}>
            <div className={styles.serviceText}>
              <h2>🏠 Kitchen Remodeling</h2>
              <p className={styles.serviceIntro}>
                The kitchen is the heart of your home. Our expert team transforms outdated kitchens 
                into modern, functional spaces that combine beauty with practicality.
              </p>
              <h3>What We Offer:</h3>
              <ul>
                <li><strong>Custom Cabinetry:</strong> Tailored storage solutions that maximize space and style</li>
                <li><strong>Countertop Installation:</strong> Granite, quartz, marble, and more premium materials</li>
                <li><strong>Appliance Integration:</strong> Modern, energy-efficient appliances seamlessly installed</li>
                <li><strong>Lighting Design:</strong> Ambient, task, and accent lighting for perfect illumination</li>
                <li><strong>Backsplash & Flooring:</strong> Beautiful tile work and durable flooring options</li>
                <li><strong>Layout Optimization:</strong> Improved workflow and space utilization</li>
              </ul>
              <div className={styles.priceRange}>
                <strong>Investment Range:</strong> $25,000 - $75,000+
              </div>
            </div>
          </div>
        </section>

        <section id="bathroom" className={styles.serviceDetail}>
          <div className={styles.serviceContent}>
            <div className={styles.serviceText}>
              <h2>🛁 Bathroom Renovation</h2>
              <p className={styles.serviceIntro}>
                Create your personal spa retreat with our comprehensive bathroom remodeling services. 
                From powder rooms to master suites, we deliver exceptional results.
              </p>
              <h3>What We Offer:</h3>
              <ul>
                <li><strong>Shower & Tub Installation:</strong> Walk-in showers, soaking tubs, and custom enclosures</li>
                <li><strong>Vanity & Storage:</strong> Custom vanities with ample storage solutions</li>
                <li><strong>Tile Work:</strong> Expert installation of ceramic, porcelain, and natural stone</li>
                <li><strong>Fixtures & Hardware:</strong> Premium faucets, showerheads, and accessories</li>
                <li><strong>Accessibility Features:</strong> Grab bars, walk-in tubs, and barrier-free showers</li>
                <li><strong>Heated Flooring:</strong> Luxury radiant floor heating systems</li>
              </ul>
              <div className={styles.priceRange}>
                <strong>Investment Range:</strong> $15,000 - $45,000+
              </div>
            </div>
          </div>
        </section>

        <section id="basement" className={styles.serviceDetail}>
          <div className={styles.serviceContent}>
            <div className={styles.serviceText}>
              <h2>🔨 Basement Finishing</h2>
              <p className={styles.serviceIntro}>
                Transform your unfinished basement into valuable living space. Whether you need 
                a home office, entertainment area, or guest suite, we make it happen.
              </p>
              <h3>What We Offer:</h3>
              <ul>
                <li><strong>Framing & Drywall:</strong> Professional construction and finishing</li>
                <li><strong>Egress Windows:</strong> Code-compliant windows for safety and natural light</li>
                <li><strong>Moisture Control:</strong> Waterproofing and humidity management systems</li>
                <li><strong>Flooring Options:</strong> Carpet, luxury vinyl, tile, and engineered hardwood</li>
                <li><strong>Built-in Entertainment:</strong> Media centers, bars, and gaming areas</li>
                <li><strong>Additional Bathrooms:</strong> Full or half bath installations</li>
              </ul>
              <div className={styles.priceRange}>
                <strong>Investment Range:</strong> $30,000 - $80,000+
              </div>
            </div>
          </div>
        </section>

        <section id="additions" className={styles.serviceDetail}>
          <div className={styles.serviceContent}>
            <div className={styles.serviceText}>
              <h2>🏗️ Home Additions</h2>
              <p className={styles.serviceIntro}>
                Expand your living space without moving. Our home additions blend seamlessly 
                with your existing structure while adding significant value.
              </p>
              <h3>What We Offer:</h3>
              <ul>
                <li><strong>Room Additions:</strong> Bedrooms, bathrooms, and living spaces</li>
                <li><strong>Second Story Additions:</strong> Maximize your lot with vertical expansion</li>
                <li><strong>Sunrooms & Conservatories:</strong> Light-filled spaces to enjoy year-round</li>
                <li><strong>Garage Conversions:</strong> Transform unused space into living areas</li>
                <li><strong>Bump-Outs:</strong> Small expansions that make a big difference</li>
                <li><strong>In-Law Suites:</strong> Self-contained living spaces for extended family</li>
              </ul>
              <div className={styles.priceRange}>
                <strong>Investment Range:</strong> $50,000 - $150,000+
              </div>
            </div>
          </div>
        </section>

        <section id="design" className={styles.serviceDetail}>
          <div className={styles.serviceContent}>
            <div className={styles.serviceText}>
              <h2>🎨 Interior Design</h2>
              <p className={styles.serviceIntro}>
                Our professional design team ensures every project reflects your personal style 
                while maximizing functionality and flow.
              </p>
              <h3>What We Offer:</h3>
              <ul>
                <li><strong>Design Consultation:</strong> In-depth discussion of your vision and needs</li>
                <li><strong>3D Renderings:</strong> Visualize your project before construction begins</li>
                <li><strong>Material Selection:</strong> Expert guidance on finishes, fixtures, and furnishings</li>
                <li><strong>Color Schemes:</strong> Professional color palette development</li>
                <li><strong>Space Planning:</strong> Optimal layout for functionality and aesthetics</li>
                <li><strong>Custom Details:</strong> Unique touches that make your space one-of-a-kind</li>
              </ul>
              <div className={styles.priceRange}>
                <strong>Investment Range:</strong> $2,000 - $15,000+ (or included with major projects)
              </div>
            </div>
          </div>
        </section>

        <section id="carpentry" className={styles.serviceDetail}>
          <div className={styles.serviceContent}>
            <div className={styles.serviceText}>
              <h2>🪟 Custom Carpentry</h2>
              <p className={styles.serviceIntro}>
                Our skilled craftsmen create beautiful, functional woodwork that adds character 
                and value to your home.
              </p>
              <h3>What We Offer:</h3>
              <ul>
                <li><strong>Built-In Shelving:</strong> Custom bookcases and display units</li>
                <li><strong>Window Seats:</strong> Cozy reading nooks with storage</li>
                <li><strong>Crown Molding & Trim:</strong> Elegant architectural details</li>
                <li><strong>Wainscoting & Paneling:</strong> Classic wall treatments</li>
                <li><strong>Custom Closets:</strong> Organized storage solutions</li>
                <li><strong>Mantels & Fireplace Surrounds:</strong> Statement focal points</li>
              </ul>
              <div className={styles.priceRange}>
                <strong>Investment Range:</strong> $3,000 - $25,000+
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Schedule a free consultation to discuss your project</p>
          <Link href="/contact" className="btn btn-primary">
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  )
}
