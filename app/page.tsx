import { Navbar } from '../components/Navbar';

export default async function Page() {
  return (
    <main>
      <Navbar />

      <section className="hero section">
        <div className="hero-glow" aria-hidden="true" />
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">MetaBox | Digital Solutions &amp; System Integration</p>
            <h1>Web Developer | Mobile App Builder | System Integrator | Zoho Specialist</h1>
            <p className="lead">
              We build <strong>bespoke web platforms</strong>, develop <strong>intuitive mobile apps</strong>,
              and <strong>implement solutions</strong> to streamline your business operations.
            </p>

            <div className="hero-actions">
              <a href="tel:+23057019002" className="btn btn-primary">
                Call Us
              </a>
              <a href="https://www.metabox.mu/lets-talk/" className="btn btn-glass">
                Let&apos;s Talk
              </a>
            </div>
          </div>

          <article id="agent" className="card glass feature-agent">
            <p className="agent-label">Zoho Integration Agent</p>
            <h2>Compatibility-first recommendations for Mauritian businesses</h2>
            <p>
              The agent evaluates business profile, industry constraints, and deployment readiness, then
              loops through compatibility checks before returning a final recommendation.
            </p>
            <div className="sample-block">
              <strong>Input:</strong> Mauritian distributor with 18 employees and fragmented stock controls
            </div>
            <div className="sample-block">
              <strong>Output:</strong> Start with Zoho Books + Inventory, add CRM in phase 2
            </div>
          </article>
        </div>
      </section>

      <section id="who" className="section">
        <div className="container">
          <article className="card glass wide">
            <h2>Who We Are</h2>
            <p>
              At <strong>MetaBox</strong>, our experienced team of developers and integrators is dedicated to
              delivering <strong>high-quality digital solutions.</strong> We believe in building strong client
              partnerships founded on <strong>Trust</strong>, applying <strong>disciplined development practices</strong>,
              and constantly <strong>learning</strong> new ways to meet your specific needs.
            </p>
            <p>
              <strong>Our Purpose:</strong> To build and implement reliable digital tools designed to improve
              your business&apos;s efficiency and performance.
            </p>
            <a href="https://www.metabox.mu/we-are/" className="text-link">
              Find out more about us
            </a>
          </article>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container services-grid">
          <article className="card glass wide">
            <h2>What We Do</h2>
            <p>We equip your business with the digital tools and operational efficiencies it needs to thrive.</p>
          </article>

          <article className="card glass">
            <h3>Web Development</h3>
            <p>
              Custom web development in Mauritius using React and Next.js: e-commerce solutions, business
              portals, and unique web apps.
            </p>
            <p>
              <a href="https://www.metabox.mu/we-do/web-development-services/" className="text-link">Our Services</a>
              {' | '}
              <a
                href="https://www.metabox.mu/our-projects/?e-filter-3ee713b-post_tag=development/#mbx-projects"
                className="text-link"
              >
                Our Projects
              </a>
            </p>
          </article>

          <article className="card glass">
            <h3>Mobile App Development</h3>
            <p>
              iOS and Android apps with Flutter, built to be intuitive and high-performance for audience
              engagement and business reach.
            </p>
            <p>
              <a href="https://www.metabox.mu/we-do/mobile-app-development-services/" className="text-link">Our Services</a>
              {' | '}
              <a href="https://www.metabox.mu/we-did/?e-filter-d986d77-post_tag=enterprise-system" className="text-link">
                Our Projects
              </a>
            </p>
          </article>

          <article className="card glass">
            <h3>Enterprise Systems (ERP)</h3>
            <p>
              ERP implementation and customization with Zoho to automate workflows and integrate data across
              departments for better decision-making.
            </p>
            <p>
              <a href="https://www.metabox.mu/we-do/enterprise-system-services/" className="text-link">Our Services</a>
              {' | '}
              <a href="https://www.metabox.mu/we-did/?e-filter-d986d77-post_tag=enterprise-system" className="text-link">
                Our Projects
              </a>
            </p>
          </article>

          <article className="card glass">
            <h3>MRA E-Invoicing</h3>
            <p>
              As an official EBS provider in Mauritius, we handle complete setup and integration to keep your
              business compliant with MRA requirements.
            </p>
            <p>
              <a href="https://www.metabox.mu/we-do/e-invoicing-services/" className="text-link">Our Services</a>
              {' | '}
              <a href="https://www.metabox.mu/we-did/?e-filter-d986d77-post_tag=videography" className="text-link">
                Our Projects
              </a>
            </p>
          </article>
        </div>
      </section>

      <section id="zoho" className="section">
        <div className="container split-grid">
          <article className="card glass">
            <h2>Zoho Partnership</h2>
            <p>
              MetaBox is a trusted <strong>Zoho Partner in Mauritius</strong>. We configure and integrate over
              <strong> 55+ Zoho applications</strong>, including Sales, CRM, Finance, and HR, aligned to your
              business operations.
            </p>
            <img
              src="https://www.metabox.mu/wp-content/uploads/2024/12/20241213_124350.gif"
              alt="Zoho Logo"
              className="zoho-logo"
            />
            <a href="https://www.metabox.mu/zoho/" className="text-link">
              Discover Zoho Solutions
            </a>
          </article>

          <article className="card glass">
            <h2>Our Portfolio (We Did)</h2>
            <ul className="portfolio-list">
              <li><a href="https://www.metabox.mu/nairaas-art-and-crafts/">Nairaa&apos;s Art and Crafts</a> - Web Development</li>
              <li><a href="https://www.metabox.mu/hadya-fhair-beauty/">Hadya Fhair Beauty</a> - Web Development</li>
              <li><a href="https://www.metabox.mu/teck-dor/">Teck D&apos;Or</a> - Enterprise System</li>
              <li><a href="https://www.metabox.mu/arcus-best-archery-supplies/">Arcus Archery Supplies</a> - Web Development</li>
              <li><a href="https://www.metabox.mu/sweets-oclock/">Sweets O&apos;Clock</a> - Web Development</li>
            </ul>
            <a href="https://www.metabox.mu/we-did/" className="text-link">
              View All Projects
            </a>
          </article>
        </div>
      </section>

      <footer id="contact" className="site-footer">
        <div className="container footer-row">
          <p>MetaBox.mu • Digital Solutions &amp; System Integration</p>
          <div className="footer-links">
            <a href="https://m.me/metaboxmu">Facebook Messenger</a>
            <a href="mailto:contact@metabox.mu">Email Us</a>
            <a href="https://www.metabox.mu/lets-talk/">Let&apos;s Talk</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
