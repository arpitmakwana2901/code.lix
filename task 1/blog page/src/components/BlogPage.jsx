import "./blogPage.css";
import image1 from "../images/image1.png";
const readNext = [
  {
    title: "Finding your creative edge",
    excerpt:
      "Learn how to identify what makes your work distinct and turn it into a repeatable process.",
    readTime: "5 min read",
  },
  {
    title: "Planning content that ships",
    excerpt:
      "A lightweight framework to plan, draft, and publish consistently without burning out.",
    readTime: "7 min read",
  },
  {
    title: "Pricing your first offer",
    excerpt:
      "Simple ways to validate demand and price your services or products with confidence.",
    readTime: "6 min read",
  },
];

function Header() {
  return (
    <header className="bp-header">
      <div className="bp-container bp-header__inner">
        <div className="bp-brand">Olivia</div>

        <nav className="bp-nav" aria-label="Primary">
          <a className="bp-nav__link" href="#">
            Experiences
          </a>
          <a className="bp-nav__link" href="#">
            Articles
          </a>
          <a className="bp-nav__link" href="#">
            About
          </a>
        </nav>

        <div className="bp-header__actions">
          <button className="bp-btn bp-btn--ghost" type="button">
            Subscribe
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bp-footer">
      <div className="bp-container bp-footer__inner">
        <div className="bp-footer__brand">
          <div className="bp-brand">Olivia</div>
          <div className="bp-muted">
            Writing about building a creative career.
          </div>
        </div>

        <div className="bp-footer__cols">
          <div className="bp-footer__col">
            <div className="bp-footer__title"></div>
            <a className="bp-footer__link" href="#">
              Pages
            </a>
            <a className="bp-footer__link" href="#">
              Home
            </a>
            <a className="bp-footer__link" href="#">
              Subscribe
            </a>
            <a className="bp-footer__link" href="#">
              404
            </a>
            {/* <a className="bp-footer__link" href="#">
              Contact
            </a> */}
          </div>

          <div className="bp-footer__col">
            {/* <div className="bp-footer__title">Contact</div> */}
            <a className="bp-footer__link" href="#">
              Categories
            </a>
            <a className="bp-footer__link" href="#">
              All
            </a>
            <a className="bp-footer__link" href="#">
              Enterpreneurship
            </a>
            <a className="bp-footer__link" href="#">
              Creator
            </a>
          </div>

          <div className="bp-footer__col">
            {/* <div className="bp-footer__title">Legal</div> */}
            <a className="bp-footer__link" href="#">
              Contact
            </a>
            <a className="bp-footer__link" href="#">
              X ()Twitter
            </a>
            <a className="bp-footer__link" href="#">
              LinkedIn
            </a>
            <a className="bp-footer__link" href="#">
              Email us
            </a>
          </div>
          <div className="bp-footer__col">
            {/* <div className="bp-footer__title">Legal</div> */}
            <a className="bp-footer__link" href="#">
              Other
            </a>
            <a className="bp-footer__link" href="#">
              Buy Templet
            </a>
            <a className="bp-footer__link" href="#">
              More Templets
            </a>
            <a className="bp-footer__link" href="#">
              Email us
            </a>
          </div>
        </div>
      </div>

      {/* <div className="bp-container bp-footer__bottom">
        <div className="bp-muted">
          © {new Date().getFullYear()} Olivia. All rights reserved.
        </div>
      </div> */}
    </footer>
  );
}

export default function BlogPage() {
  return (
    <div className="bp-page">
      <Header />

      <main className="bp-main">
        <article className="bp-container bp-article">
          <header className="bp-article__header">
            <h1 className="bp-title">
              Turning your passion into a full-time career
            </h1>
            <p className="bp-lede">
              A practical guide to building an audience, monetising your work,
              and staying consistent.
            </p>
          </header>

          <img
            src={image1}
            className="bp-hero"
            role="img"
            aria-label="Article hero image"
          />

          <section className="bp-section">
            <h2 className="bp-h2">Introduction</h2>
            <p className="bp-p">
              Turning a creative passion into a sustainable income is less about
              sudden breakthroughs and more about building a clear system: a
              niche, a habit of shipping, and a simple offer.
            </p>
            {/* <ul className="bp-list">
              <li>Pick a specific audience you can help</li>
              <li>Share your process (not just outcomes)</li>
              <li>Start small and iterate fast</li>
            </ul> */}
          </section>

          <section className="bp-section">
            <h2 className="bp-h2">Monetising your passion</h2>
            <p className="bp-p">
              Start by identifying ways to monetise your passion. Finding a
              revenue stream is key, whether through:
            </p>
            <ul className="bp-list">
              <li>Selling products</li>
              <li>Offering services</li>
              <li>Or creating content</li>
            </ul>
          </section>

          <section className="bp-section">
            <h2 className="bp-h2">Building an audience</h2>
            <p className="bp-p">
              Use social media, blogs, and other platforms to grow your
              following and create a community around your passion.
            </p>

            <div className="bp-inline-media">
              <img
                src={image1}
                className="bp-inline-media__img"
                role="img"
                aria-label="Inline image"
              />
            </div>
          </section>

          <section className="bp-section">
            <h2 className="bp-h2">Maintaining consistency</h2>
            <p className="bp-p">
              Consistency is critical in turning your passion into a career. Set
              a schedule, stick to it, and continuously improve your craft to
              keep your audience engaged and loyal.
            </p>
            {/* <ul className="bp-list">
              <li>Choose a cadence you can sustain (weekly beats daily)</li>
              <li>Create templates for your posts</li>
              <li>Batch research, then write in smaller sessions</li>
            </ul> */}
          </section>

          <section className="bp-section">
            <h2 className="bp-h2">Monetising your passion</h2>
            <p className="bp-p">
              Start by identifying ways to monetise your passion. Finding a
              revenue stream is key, whether through:
            </p>
            <ul className="bp-list">
              <li>Selling products</li>
              <li>Offering services</li>
              <li>Or creating content</li>
            </ul>
          </section>

          <section className="bp-readnext">
            <h2 className="bp-h2">Read Next</h2>

            <div className="bp-cards">
              {readNext.map((item) => (
                <a className="bp-card" href="#" key={item.title}>
                  <div
                    className="bp-card__thumb"
                    role="img"
                    aria-label="Post thumbnail"
                  />
                  <div className="bp-card__body">
                    <div className="bp-card__title">{item.title}</div>
                    <div className="bp-card__excerpt">{item.excerpt}</div>
                    <div className="bp-card__meta">{item.readTime}</div>
                  </div>
                </a>
              ))}
            </div>
          </section>

          <section className="bp-cta">
            <div className="bp-cta__card">
              <div className="bp-cta__eyebrow">Try Flair on your blog</div>
              <div className="bp-cta__title">
                Flair – a customizable, modern, stylish ghost theme for
                companies & startups. Well-documented and easy to set up.{" "}
              </div>
              <button className="bp-btn bp-btn--primary" type="button">
                Buy now
              </button>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
