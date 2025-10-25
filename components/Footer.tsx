import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          <div className={styles.footerSection}>
            <h4>Elite Home Remodeling</h4>
            <p>Transforming houses into dream homes since 2003. Quality craftsmanship and exceptional service.</p>
            <div className={styles.socialLinks}>
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="LinkedIn">💼</a>
            </div>
          </div>
          
          <div className={styles.footerSection}>
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className={styles.footerSection}>
            <h4>Services</h4>
            <ul>
              <li><Link href="/services#kitchen">Kitchen Remodeling</Link></li>
              <li><Link href="/services#bathroom">Bathroom Renovation</Link></li>
              <li><Link href="/services#basement">Basement Finishing</Link></li>
              <li><Link href="/services#additions">Home Additions</Link></li>
            </ul>
          </div>
          
          <div className={styles.footerSection}>
            <h4>Contact Info</h4>
            <ul className={styles.contactInfo}>
              <li>📞 (555) 123-4567</li>
              <li>📧 info@eliteremodeling.com</li>
              <li>📍 123 Main Street<br />Springfield, ST 12345</li>
              <li>🕐 Mon-Fri: 8am-6pm<br />Sat: 9am-4pm</li>
            </ul>
          </div>
        </div>
        
        <div className={styles.footerBottom}>
          <p>&copy; {new Date().getFullYear()} Elite Home Remodeling. All rights reserved.</p>
          <div className={styles.footerBottomLinks}>
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
