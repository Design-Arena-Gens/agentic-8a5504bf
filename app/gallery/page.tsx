import styles from './gallery.module.css'

export const metadata = {
  title: 'Project Gallery - Elite Home Remodeling',
  description: 'Browse our portfolio of completed home remodeling projects including kitchens, bathrooms, basements, and more.',
}

const projects = [
  {
    id: 1,
    title: 'Modern Kitchen Transformation',
    category: 'Kitchen',
    description: 'Complete kitchen renovation with custom cabinetry, quartz countertops, and high-end appliances.',
    before: '🏚️',
    after: '✨'
  },
  {
    id: 2,
    title: 'Luxury Master Bathroom',
    category: 'Bathroom',
    description: 'Spa-like master bath with walk-in shower, soaking tub, and marble tile.',
    before: '🏚️',
    after: '✨'
  },
  {
    id: 3,
    title: 'Contemporary Kitchen Redesign',
    category: 'Kitchen',
    description: 'Open concept kitchen with island, pendant lighting, and sleek finishes.',
    before: '🏚️',
    after: '✨'
  },
  {
    id: 4,
    title: 'Finished Basement Entertainment',
    category: 'Basement',
    description: 'Full basement finish with home theater, bar area, and game room.',
    before: '🏚️',
    after: '✨'
  },
  {
    id: 5,
    title: 'Guest Bathroom Refresh',
    category: 'Bathroom',
    description: 'Updated guest bath with new vanity, tile work, and modern fixtures.',
    before: '🏚️',
    after: '✨'
  },
  {
    id: 6,
    title: 'Two-Story Addition',
    category: 'Addition',
    description: 'Added master suite and home office with seamless integration to existing home.',
    before: '🏚️',
    after: '✨'
  },
  {
    id: 7,
    title: 'Farmhouse Kitchen Update',
    category: 'Kitchen',
    description: 'Rustic farmhouse kitchen with shiplap, farmhouse sink, and open shelving.',
    before: '🏚️',
    after: '✨'
  },
  {
    id: 8,
    title: 'Basement Living Suite',
    category: 'Basement',
    description: 'In-law suite with bedroom, bathroom, and kitchenette.',
    before: '🏚️',
    after: '✨'
  },
  {
    id: 9,
    title: 'Classic Bathroom Remodel',
    category: 'Bathroom',
    description: 'Timeless bathroom design with subway tile and classic fixtures.',
    before: '🏚️',
    after: '✨'
  }
]

export default function Gallery() {
  return (
    <div className={styles.galleryPage}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <h1>Our Project Gallery</h1>
          <p>Explore our portfolio of stunning home transformations</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section">
        <div className="container">
          <div className={styles.filters}>
            <button className={`${styles.filterBtn} ${styles.active}`}>All Projects</button>
            <button className={styles.filterBtn}>Kitchens</button>
            <button className={styles.filterBtn}>Bathrooms</button>
            <button className={styles.filterBtn}>Basements</button>
            <button className={styles.filterBtn}>Additions</button>
          </div>

          <div className={styles.gallery}>
            {projects.map((project) => (
              <div key={project.id} className={styles.projectCard}>
                <div className={styles.projectImages}>
                  <div className={styles.imageContainer}>
                    <div className={styles.imagePlaceholder}>
                      <span className={styles.beforeLabel}>BEFORE</span>
                      <span className={styles.emoji}>{project.before}</span>
                    </div>
                  </div>
                  <div className={styles.imageContainer}>
                    <div className={styles.imagePlaceholder}>
                      <span className={styles.afterLabel}>AFTER</span>
                      <span className={styles.emoji}>{project.after}</span>
                    </div>
                  </div>
                </div>
                <div className={styles.projectInfo}>
                  <span className={styles.category}>{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonials}>
        <div className="container">
          <h2>What Our Clients Say</h2>
          <div className={styles.testimonialGrid}>
            <div className={styles.testimonial}>
              <div className={styles.stars}>⭐⭐⭐⭐⭐</div>
              <p>"Elite Home Remodeling transformed our outdated kitchen into a stunning modern space. The team was professional, timely, and the quality exceeded our expectations!"</p>
              <div className={styles.client}>
                <strong>Sarah & Michael T.</strong>
                <span>Kitchen Remodel, 2024</span>
              </div>
            </div>
            <div className={styles.testimonial}>
              <div className={styles.stars}>⭐⭐⭐⭐⭐</div>
              <p>"Our basement was just wasted space until Elite came along. Now it's our favorite room in the house! The attention to detail was incredible."</p>
              <div className={styles.client}>
                <strong>Robert & Jennifer M.</strong>
                <span>Basement Finishing, 2023</span>
              </div>
            </div>
            <div className={styles.testimonial}>
              <div className={styles.stars}>⭐⭐⭐⭐⭐</div>
              <p>"From design to completion, the entire process was smooth. Our new master bathroom feels like a luxury spa. Worth every penny!"</p>
              <div className={styles.client}>
                <strong>David & Lisa K.</strong>
                <span>Bathroom Renovation, 2024</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container">
          <h2>Ready to Transform Your Home?</h2>
          <p>Let's create your dream space together</p>
          <a href="/contact" className="btn btn-secondary">
            Start Your Project
          </a>
        </div>
      </section>
    </div>
  )
}
