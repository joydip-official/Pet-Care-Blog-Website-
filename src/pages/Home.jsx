import NewsletterForm from '../components/NewsletterForm.jsx';

export default function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="trust-badge">
              <span className="trust-dot" aria-hidden="true"></span>
              Trusted by Pet Parents
              <span className="avatars" aria-hidden="true">
                <span className="avatar"></span><span className="avatar"></span><span className="avatar"></span>
              </span>
            </p>

            <h1 id="hero-title" className="hero-title">
              Your Pet's<br /><span className="text-accent">Best Care</span><br />
              Starts Here
              <span className="heart" aria-hidden="true">
                <svg width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="18" cy="18" r="18" fill="#FECACA"/>
                  <path d="M18 27C18 27 9 21.5 9 15.5C9 12.5 11 11 13 11C14.5 11 16 12 18 14C20 12 21.5 11 23 11C25 11 27 12.5 27 15.5C27 21.5 18 27 18 27Z" fill="#EF4444"/>
                  <path d="M18 23.5C18 23.5 12.5 19.5 12.5 15.8C12.5 14 13.8 13.2 15 13.2C15.8 13.2 16.8 13.8 18 15.2C19.2 13.8 20.2 13.2 21 13.2C22.2 13.2 23.5 14 23.5 15.8C23.5 19.5 18 23.5 18 23.5Z" fill="#fff"/>
                </svg>
              </span>
            </h1>

            <p className="hero-sub">
              Expert guides on training, nutrition, and care to help your furry
              companion live a longer, happier life.
            </p>

            <div className="hero-cta">
              <a href="#guides" className="btn btn-primary">Read Guides <svg width="20" height="20" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style={{ verticalAlign: 'middle' }}><circle cx="32" cy="40" r="9" fill="#fff"/><circle cx="20" cy="26" r="4.5" fill="#fff"/><circle cx="29" cy="20" r="4.5" fill="#fff"/><circle cx="37" cy="20" r="4.5" fill="#fff"/><circle cx="46" cy="26" r="4.5" fill="#fff"/></svg></a>
              <a href="#picks" className="btn btn-ghost">Explore Top Picks</a>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="false">
            <div className="hero-stage">
              <svg className="hero-blob-svg" viewBox="0 0 600 520" aria-hidden="true" focusable="false" preserveAspectRatio="none">
                <path fill="#BFE3F2" d="M 80 500 L 80 260 C 80 140, 180 50, 300 50 C 420 50, 520 140, 520 260 L 520 500 Z"/>
              </svg>
              <img className="hero-img" src="/assets/images/hero-dog.png" alt="Happy golden retriever smiling" />

              <span className="float-badge float-badge--paw" aria-hidden="true">
                <svg width="30" height="30" viewBox="0 0 64 64"><circle cx="32" cy="38" r="10" fill="#FF6B6B"/><circle cx="18" cy="24" r="5" fill="#FF6B6B"/><circle cx="28" cy="18" r="5" fill="#FF6B6B"/><circle cx="38" cy="18" r="5" fill="#FF6B6B"/><circle cx="48" cy="24" r="5" fill="#FF6B6B"/></svg>
              </span>
              <span className="float-badge float-badge--bone" aria-hidden="true">
                <svg width="30" height="30" viewBox="0 0 64 64"><path d="M16 26 C12 22,12 16,18 14 C22 12,26 16,26 20 L38 20 C38 16,42 12,46 14 C52 16,52 22,48 26 C52 30,52 36,46 38 C42 40,38 36,38 32 L26 32 C26 36,22 40,18 38 C12 36,12 30,16 26 Z" fill="#FFA726"/></svg>
              </span>

              <span className="hero-doodle hero-doodle--bone" aria-hidden="true">
                <svg viewBox="0 0 40 20" width="36" height="18" fill="none" stroke="#60A5FA" strokeWidth="1.6" strokeLinecap="round"><path d="M5 10 C 8 4, 14 4, 16 10 C 18 16, 24 16, 28 10 C 32 4, 36 6, 38 10"/></svg>
              </span>
              <span className="hero-doodle hero-doodle--bone2" aria-hidden="true">
                <svg viewBox="0 0 40 20" width="32" height="16" fill="none" stroke="#60A5FA" strokeWidth="1.6" strokeLinecap="round"><path d="M5 10 C 8 4, 14 4, 16 10 C 18 16, 24 16, 28 10 C 32 4, 36 6, 38 10"/></svg>
              </span>
              <span className="hero-doodle hero-doodle--spark" aria-hidden="true">
                <svg viewBox="0 0 30 30" width="30" height="30" fill="none" stroke="#FF6B2C" strokeWidth="2" strokeLinecap="round"><path d="M22 6 L26 4"/><path d="M24 12 L28 12"/><path d="M22 18 L26 20"/></svg>
              </span>
              <span className="hero-doodle hero-doodle--flower" aria-hidden="true">
                <svg viewBox="0 0 30 30" width="34" height="34" fill="none" stroke="#FBBF24" strokeWidth="1.8" strokeLinecap="round"><path d="M15 5 V11"/><path d="M15 19 V25"/><path d="M5 15 H11"/><path d="M19 15 H25"/><path d="M8 8 L12 12"/><path d="M22 22 L18 18"/><path d="M22 8 L18 12"/><path d="M8 22 L12 18"/></svg>
              </span>

              <svg className="hero-arrow" viewBox="0 0 120 80" aria-hidden="true" focusable="false">
                <path d="M105 10 C 95 50, 55 65, 20 55" fill="none" stroke="#1a1a1a" strokeWidth="1.8" strokeDasharray="5 5" strokeLinecap="round"/>
                <path d="M28 50 L 17 55 L 26 62" fill="none" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            <aside className="hero-card" aria-label="Featured food highlight">
              <span className="hero-card-lines" aria-hidden="true">
                <svg viewBox="0 0 30 30" width="30" height="30" fill="none" stroke="#FF6B2C" strokeWidth="2" strokeLinecap="round"><path d="M22 6 L26 4"/><path d="M24 12 L28 12"/><path d="M22 18 L26 20"/></svg>
              </span>
              <div className="hero-card-icon" aria-hidden="true">
                <img src="/assets/images/food-bowl.png" alt="" width="60" height="60" style={{ objectFit: 'contain' }} />
              </div>
              <h3>The Best Food for Your Furry Friend</h3>
              <p>Top rated picks &amp; honest reviews to make the right choice.</p>
              <a href="#picks" className="btn btn-primary btn-sm">See Top Picks</a>
            </aside>
          </div>
        </div>
      </section>

      {/* ============ CATEGORIES ============ */}
      <section className="categories" aria-label="Pet care categories">
        <div className="container">
          <div className="cat-bar">
            {[
              { cls: 'cat-thumb--dog', title: 'Dog Care', sub: 'Guides & Tips' },
              { cls: 'cat-thumb--cat', title: 'Cat Care', sub: 'Guides & Tips' },
              { cls: 'cat-thumb--food', title: 'Nutrition', sub: 'Food & Diets' },
              { cls: 'cat-thumb--toy', title: 'Training', sub: 'Tips & Tricks' },
              { cls: 'cat-thumb--rabbit', title: 'Small Pets', sub: 'Care Guides' },
            ].map((c) => (
              <a key={c.title} className="cat-item" href="#">
                <span className={`cat-thumb ${c.cls}`}></span>
                <span className="cat-info">
                  <strong>{c.title}</strong>
                  <small>{c.sub}</small>
                  <span className="cat-arrow" aria-hidden="true">→</span>
                </span>
              </a>
            ))}
            <span className="cat-paw" aria-hidden="true">
              <svg width="52" height="52" viewBox="0 0 64 64"><circle cx="32" cy="38" r="10" fill="#BFDBFE"/><circle cx="18" cy="24" r="5" fill="#BFDBFE"/><circle cx="28" cy="18" r="5" fill="#BFDBFE"/><circle cx="38" cy="18" r="5" fill="#BFDBFE"/><circle cx="48" cy="24" r="5" fill="#BFDBFE"/></svg>
            </span>
          </div>
        </div>
      </section>

      {/* ============ FEATURED GUIDES ============ */}
      <section className="section" id="guides" aria-labelledby="guides-title">
        <div className="container">
          <div className="section-head">
            <h2 id="guides-title" className="section-title underline">Featured Guides</h2>
            <a href="#" className="link-arrow">View All Guides →</a>
          </div>

          <div className="guides-grid">
            {[
              { img: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80', tag: 'TRAINING', tagCls: 'tag-training', title: '5 Essential Commands Every Puppy Needs to Learn', desc: 'Build a strong foundation through positive reinforcement training.', meta: 'By Sarah Mitchell · May 12, 2024 · 8 min read' },
              { img: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&q=80', tag: 'HEALTH', tagCls: 'tag-health', title: "Decoding Cat Nutrition: What's Really in the Bowl?", desc: 'Understand ingredient labels and choose the best nutrition for cats.', meta: 'By Olivia Bennett · May 10, 2024 · 6 min read' },
              { img: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&q=80', tag: 'FOOD', tagCls: 'tag-food', title: 'Natural Treats Your Pet Will Actually Love', desc: 'Explore healthy, single-ingredient treats for good boys and girls.', meta: 'By Daniel Cole · May 8, 2024 · 7 min read' },
            ].map((g) => (
              <article key={g.title} className="card card-blog">
                <div className="card-media">
                  <img src={g.img} alt="" loading="lazy" />
                  <span className={`tag ${g.tagCls}`}>{g.tag}</span>
                </div>
                <div className="card-body">
                  <h3 className="card-title">{g.title}</h3>
                  <p className="card-desc">{g.desc}</p>
                  <p className="card-meta">{g.meta}</p>
                </div>
              </article>
            ))}

            <aside className="card card-trust" aria-label="Why trust our picks">
              <h3 className="card-title">Why Trust Our Picks?</h3>
              <ul className="check-list">
                <li>Handpicked by pet experts</li>
                <li>Hours of research &amp; testing</li>
                <li>Honest reviews, always</li>
                <li>Best value for your money</li>
              </ul>
              <div className="card-trust-img" aria-hidden="true">
                <img src="/assets/images/trust-dog.png" alt="" loading="lazy" />
              </div>
              <span className="trust-heart trust-heart--left" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 36 36"><path d="M18 30C18 30 7 23 7 15C7 11.5 9.5 10 12 10C14 10 16 11.5 18 14C20 11.5 22 10 24 10C26.5 10 29 11.5 29 15C29 23 18 30 18 30Z" fill="#FF6B6B"/></svg>
              </span>
              <span className="trust-heart trust-heart--right" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 36 36"><path d="M18 30C18 30 7 23 7 15C7 11.5 9.5 10 12 10C14 10 16 11.5 18 14C20 11.5 22 10 24 10C26.5 10 29 11.5 29 15C29 23 18 30 18 30Z" fill="#FF6B6B"/></svg>
              </span>
            </aside>
          </div>
        </div>
      </section>

      {/* ============ TOP PICKS ============ */}
      <section className="section section--tight" id="picks" aria-labelledby="picks-title">
        <div className="container">
          <div className="section-head">
            <h2 id="picks-title" className="section-title underline">Top Picks This Month</h2>
          </div>

          <div className="picks-grid">
            {[
              { img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&q=80', ribbon: 'Best Seller', title: 'Grain-Free Salmon Feast', stars: 4.8, count: 128, price: '$54.99' },
              { img: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&q=80', title: 'Smart Chase Interactive Toy', stars: 4.7, count: 89, price: '$39.00' },
              { img: 'https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?w=400&q=80', title: 'Cloud 9 Orthopedic Bed', stars: 4.9, count: 200, price: '$89.00' },
              { img: 'https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?w=400&q=80', title: 'Dental Chews for Dogs', stars: 4.6, count: 76, price: '$24.50' },
            ].map((p) => (
              <article key={p.title} className="card card-product">
                <div className="card-media">
                  {p.ribbon && <span className="ribbon">{p.ribbon}</span>}
                  <img src={p.img} alt="" loading="lazy" />
                </div>
                <div className="card-body">
                  <h3 className="product-title">{p.title}</h3>
                  <div className="rating" aria-label={`Rated ${p.stars} out of 5`}>
                    <span className="stars" aria-hidden="true">★★★★★</span>
                    <small>{p.stars} ({p.count})</small>
                  </div>
                  <div className="product-foot">
                    <span className="price">{p.price}</span>
                    <button className="btn btn-outline btn-xs">Check Details</button>
                  </div>
                </div>
              </article>
            ))}

            <aside className="card card-promo" aria-hidden="true">
              <div className="promo-bg"></div>
              <img src="https://images.unsplash.com/photo-1558788353-f76d92427f16?w=400&q=80" alt="" loading="lazy" />
            </aside>
          </div>
        </div>
      </section>

      {/* ============ COMPARISON + TOOLS ============ */}
      <section className="section section--tight" aria-label="Comparison and tools">
        <div className="container compare-grid">
          <article className="compare-card" aria-labelledby="compare-title">
            <div className="compare-dog compare-dog--left" aria-hidden="true">
              <svg className="compare-blob" viewBox="0 0 200 200" preserveAspectRatio="none">
                <path fill="#D1FADF" d="M40 30 C 80 10, 160 20, 175 70 C 195 120, 170 175, 110 180 C 50 185, 15 145, 15 95 C 15 55, 20 40, 40 30 Z"/>
              </svg>
              <img src="/assets/images/compare-bulldog.png" alt="French bulldog" loading="lazy" />
            </div>

            <div className="compare-content">
              <div className="compare-header">
                <h2 id="compare-title" className="compare-title">Best Dog Food: Premium vs Budget</h2>
                <span className="compare-fav" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF6B2C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                </span>
              </div>

              <div className="compare-cols">
                <div className="compare-col">
                  <h3 className="compare-heading text-success">Premium Grain-Free</h3>
                  <ul className="check-list check-list--circle check-list--green">
                    <li>High quality protein source</li>
                    <li>No artificial flavors or fillers</li>
                    <li>Added probiotics for gut health</li>
                  </ul>
                </div>

                <div className="compare-divider" aria-hidden="true">
                  <span className="compare-vs">VS</span>
                </div>

                <div className="compare-col">
                  <h3 className="compare-heading text-accent">Budget Friendly</h3>
                  <ul className="check-list check-list--circle check-list--orange">
                    <li>Affordable daily nutrition</li>
                    <li>Widely available in retail stores</li>
                    <li>Contains essential nutrients</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="compare-dog compare-dog--right" aria-hidden="true">
              <svg className="compare-blob" viewBox="0 0 200 200" preserveAspectRatio="none">
                <path fill="#FFE0CC" d="M30 70 C 30 30, 90 10, 140 25 C 185 40, 195 100, 175 145 C 155 185, 90 195, 50 165 C 10 130, 30 100, 30 70 Z"/>
              </svg>
              <img src="/assets/images/compare-golden.png" alt="Golden retriever" loading="lazy" />
            </div>
          </article>

          <aside className="tools-card" aria-labelledby="tools-title">
            <h2 id="tools-title" className="tools-title">Helpful Pet Tools</h2>
            <a href="#" className="tool-row">
              <span className="tool-icon tool-icon--calc" aria-hidden="true">🧮</span>
              <span className="tool-info">
                <strong>Pet Food Calculator</strong>
                <small>Find the perfect portion size based on your pet's weight and activity level.</small>
              </span>
              <span className="tool-go" aria-hidden="true">→</span>
            </a>
            <a href="#" className="tool-row">
              <span className="tool-icon tool-icon--age" aria-hidden="true">📅</span>
              <span className="tool-info">
                <strong>Pet Age Calculator</strong>
                <small>Convert your pet's age into human years and understand their life stage.</small>
              </span>
              <span className="tool-go" aria-hidden="true">→</span>
            </a>
          </aside>
        </div>
      </section>

      {/* ============ LATEST ARTICLES ============ */}
      <section className="section section--tight" id="blog" aria-labelledby="blog-title">
        <div className="container">
          <div className="section-head">
            <h2 id="blog-title" className="section-title underline">Latest Articles</h2>
            <a href="#" className="link-arrow">View All Articles →</a>
          </div>

          <div className="articles-grid">
            {[
              { img: 'https://images.unsplash.com/photo-1601758174039-3d75bafe1b32?w=400&q=80', tag: 'TRAINING', tagCls: 'tag-training', title: 'How to Stop Leash Pulling: A Step-by-Step Guide', meta: 'May 11, 2024 · 6 min read' },
              { img: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&q=80', tag: 'HEALTH', tagCls: 'tag-health', title: 'Signs Your Cat Might Be Stressed (And What to Do)', meta: 'May 9, 2024 · 7 min read' },
              { img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80', tag: 'FOOD', tagCls: 'tag-food', title: "Human Foods Dogs Can (and Can't) Eat", meta: 'May 7, 2024 · 5 min read' },
              { img: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80', tag: 'CARE', tagCls: 'tag-care', title: 'Daily Grooming Routine for a Happy, Healthy Dog', meta: 'May 6, 2024 · 6 min read' },
            ].map((a) => (
              <article key={a.title} className="card card-blog card-blog--sm">
                <div className="card-media">
                  <img src={a.img} alt="" loading="lazy" />
                  <span className={`tag ${a.tagCls}`}>{a.tag}</span>
                </div>
                <div className="card-body">
                  <h3 className="card-title">{a.title}</h3>
                  <p className="card-meta">{a.meta}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="section cta-wrap" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta-card">
            <span className="cta-paw cta-paw--1" aria-hidden="true">🐾</span>
            <span className="cta-paw cta-paw--2" aria-hidden="true">🐾</span>
            <img className="cta-img cta-img--left" src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=240&q=80" alt="French bulldog face" loading="lazy" />
            <div className="cta-copy">
              <h2 id="cta-title">Find the Best Care for Your Pet</h2>
              <p>Join thousands of pet parents who trust PuppyCare for expert guides, honest reviews, and the best product recommendations.</p>
            </div>
            <div className="cta-form-wrap">
              <NewsletterForm id="cta-email" buttonLabel="Get Free Tips →" successMsg="✓ Subscribed!" className="cta-form" />
              <small className="cta-note">✓ No spam. Unsubscribe anytime.</small>
            </div>
            <img className="cta-img cta-img--right" src="/assets/images/cta-bowl.png" alt="Bowl of dog food" loading="lazy" />
          </div>
        </div>
      </section>
    </>
  );
}
