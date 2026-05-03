import { Link } from 'react-router-dom';
import NewsletterForm from '../components/NewsletterForm.jsx';

export default function Blog() {
  return (
    <div className="blog-page">
      {/* ============ BREADCRUMB ============ */}
      <nav className="container breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><Link to="/">Home</Link></li>
          <li><a href="#training">Training</a></li>
          <li aria-current="page">5 Essential Commands Every Puppy Needs to Learn</li>
        </ol>
      </nav>

      {/* ============ ARTICLE HERO ============ */}
      <section className="container article-hero">
        <div className="article-hero-copy">
          <span className="tag tag--training">TRAINING</span>
          <h1 className="article-title">
            5 Essential Commands<br />
            Every Puppy Needs<br />
            to Learn
            <span className="heart-inline" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 36 36"><circle cx="18" cy="18" r="18" fill="#FECACA"/><path d="M18 27S9 21.5 9 15.5C9 12.5 11 11 13 11c1.5 0 3 1 5 3 2-2 3.5-3 5-3 2 0 4 1.5 4 4.5C27 21.5 18 27 18 27Z" fill="#EF4444"/><path d="M18 23.5s-5.5-4-5.5-7.7c0-1.8 1.3-2.6 2.5-2.6.8 0 1.8.6 3 2 1.2-1.4 2.2-2 3-2 1.2 0 2.5.8 2.5 2.6 0 3.7-5.5 7.7-5.5 7.7Z" fill="#fff"/></svg>
            </span>
          </h1>
          <p className="article-sub">Training your puppy doesn't have to be hard. These five commands are the foundation of good behavior, safety, and a happy life together.</p>
          <div className="byline">
            <img src="https://i.pravatar.cc/64?img=47" alt="" className="byline-avatar" />
            <div>
              <div className="byline-author">By Sarah Mitchell</div>
              <div className="byline-meta">May 12, 2024 · 8 min read · Updated May 2026</div>
            </div>
          </div>
        </div>

        <div className="article-hero-media">
          <div className="hero-blob-bg" aria-hidden="true"></div>
          <img className="article-hero-img" src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&q=80" alt="Golden retriever puppy running in a field" loading="lazy" />
          <span className="float-badge float-badge--paw" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#FF6B2C"><circle cx="6" cy="9" r="2"/><circle cx="10" cy="5" r="2"/><circle cx="14" cy="5" r="2"/><circle cx="18" cy="9" r="2"/><path d="M12 11c-3 0-6 3-6 6 0 2 2 3 4 3 1 0 1-1 2-1s1 1 2 1c2 0 4-1 4-3 0-3-3-6-6-6Z"/></svg>
          </span>
          <span className="float-badge float-badge--bone" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#FF6B2C"><path d="M5 8a3 3 0 0 1 4-2 2 2 0 0 0 2 1l5 5a2 2 0 0 0 1 2 3 3 0 1 1-3 3 2 2 0 0 0-2-1l-5-5a2 2 0 0 0-1-2 3 3 0 0 1-1-1Z"/></svg>
          </span>
        </div>

        <aside className="hero-sidecard">
          <div className="hero-sidecard-icon" aria-hidden="true">🍲</div>
          <h3>The Best Food for Your Furry Friend</h3>
          <p>Top rated picks &amp; honest reviews to make the right choice.</p>
          <a href="#" className="btn btn-primary btn-sm">See Top Picks 🛒</a>
        </aside>
      </section>

      {/* ============ MAIN GRID ============ */}
      <div className="container blog-grid">
        <article className="blog-article">
          {/* Quick Answer */}
          <div className="quick-answer">
            <div className="quick-answer-body">
              <h2><span className="qa-paw" aria-hidden="true">🐾</span> Quick Answer</h2>
              <p>The 5 essential puppy commands are: <strong>Sit, Stay, Come, Down,</strong> and <strong>Leave It</strong>. These commands help build discipline, safety, and communication between you and your pet.</p>
            </div>
            <img className="quick-answer-img" src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=180&q=80" alt="" loading="lazy" />
          </div>

          {/* Recommended Tool */}
          <div className="rec-tool">
            <span className="rec-badge">Top Pick</span>
            <img className="rec-tool-img" src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=200&q=80" alt="Smart Training Clicker" loading="lazy" />
            <div className="rec-tool-body">
              <h3>Recommended Training Tool</h3>
              <p className="rec-tool-name">Smart Training Clicker</p>
              <ul className="check-list check-list--accent rec-tool-list">
                <li>Helps faster learning</li>
                <li>Used by professionals</li>
                <li>Beginner friendly</li>
              </ul>
              <div className="rec-tool-rating">
                <span className="stars" aria-label="Rated 4.7 out of 5">★★★★★</span>
                <span className="rec-tool-meta">4.7 (198 reviews)</span>
              </div>
            </div>
            <a href="#" className="btn btn-primary rec-tool-cta">Check Price 🛒</a>
          </div>

          {/* TOC */}
          <nav className="toc" aria-label="In this guide">
            <h2 className="toc-title">In This Guide</h2>
            <ol className="toc-list">
              <li><a href="#why">Why training matters</a></li>
              <li><a href="#sit">Command #1: Sit</a></li>
              <li><a href="#stay">Command #2: Stay</a></li>
              <li><a href="#come">Command #3: Come</a></li>
              <li><a href="#down">Command #4: Down</a></li>
              <li><a href="#leave">Command #5: Leave It</a></li>
              <li><a href="#tools">Best training tools</a></li>
              <li><a href="#faq">Frequently asked questions</a></li>
            </ol>
          </nav>

          <section id="why" className="prose">
            <h2>Why Training Your Puppy Is Important</h2>
            <p>Training builds trust, creates clear communication, and keeps your puppy safe in everyday situations. It also strengthens the bond between you and your furry friend.</p>
          </section>

          <section id="sit" className="cmd-section">
            <h3 className="cmd-heading"><span className="cmd-num">1.</span> Sit</h3>
            <div className="cmd-body">
              <div>
                <p>"Sit" is often the first command puppies learn. It's simple but powerful.</p>
                <ul className="check-list check-list--green-bg">
                  <li>Hold a treat close to your puppy's nose.</li>
                  <li>Move it slowly upward.</li>
                  <li>As their head follows, their bottom will naturally lower.</li>
                  <li>Say "Sit" and give the treat!</li>
                </ul>
                <div className="tip">
                  <span className="tip-icon" aria-hidden="true">💡</span>
                  <span><strong>Tip:</strong> Practice in short sessions (5–10 minutes) and reward often.</span>
                </div>
              </div>
              <img src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80" alt="Puppy sitting and accepting a treat" loading="lazy" />
            </div>
          </section>

          {/* Accordion for the rest */}
          <div className="accordion">
            {[
              { t: '2. Stay', c: 'Once your puppy can sit, "Stay" teaches patience and self-control. Start with very short durations and gradually build up.' },
              { t: '3. Come', c: '"Come" is a safety command. Practice in a low-distraction area and always reward with enthusiasm.' },
              { t: '4. Down', c: '"Down" helps calm an excitable puppy. Lure them with a treat from sit to a lying position.' },
              { t: '5. Leave It', c: '"Leave It" prevents your puppy from picking up dangerous items. Trade for a higher-value reward.' },
            ].map((d) => (
              <details key={d.t}>
                <summary><span className="acc-paw" aria-hidden="true">🐾</span> {d.t}</summary>
                <div className="acc-body"><p>{d.c}</p></div>
              </details>
            ))}
          </div>

          {/* Tools Compare */}
          <section id="tools" className="tools-compare">
            <h2>Best Training Tools Compared</h2>
            <div className="tools-compare-grid">
              {[
                { badge: 'Best Overall', badgeCls: 'tool-badge--orange', cta: 'tool-cta', img: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=300&q=80', name: 'Smart Training Clicker', stars: '★★★★★', count: '4.7 (198)', pros: [['ok','Easy to use'],['ok','Great for all dogs'],['bad','Requires batteries']] },
                { badge: 'Best Value', badgeCls: 'tool-badge--blue', cta: 'tool-cta tool-cta--blue', img: 'https://images.unsplash.com/photo-1602559983283-2d9b88f6abe6?w=300&q=80', name: 'Treat Pouch Bag', stars: '★★★★☆', count: '4.6 (142)', pros: [['ok','Hands-free training'],['ok','Large storage'],['bad','Not waterproof']] },
                { badge: 'Premium Pick', badgeCls: 'tool-badge--green', cta: 'tool-cta tool-cta--green', img: 'https://images.unsplash.com/photo-1588943211346-0908a1fb0b01?w=300&q=80', name: 'Training Rope Toy', stars: '★★★★☆', count: '4.8 (96)', pros: [['ok','Durable & safe'],['ok','Great for tug & fetch'],['bad','Pricey']] },
              ].map((t) => (
                <article key={t.name} className="tool-card">
                  <span className={`tool-badge ${t.badgeCls}`}>{t.badge}</span>
                  <img src={t.img} alt={t.name} loading="lazy" />
                  <h3>{t.name}</h3>
                  <div className="tool-rating"><span className="stars">{t.stars}</span> <span>{t.count}</span></div>
                  <ul className="tool-pros">
                    {t.pros.map(([cls, txt]) => <li key={txt} className={cls}>{txt}</li>)}
                  </ul>
                  <a href="#" className={`btn btn-primary ${t.cta}`}>Check Price</a>
                </article>
              ))}
            </div>
            <p className="affiliate-note">We may earn a commission when you purchase through our links. <a href="#">Learn more</a></p>
          </section>

          {/* FAQ */}
          <section id="faq" className="faq">
            <h2>Frequently Asked Questions</h2>
            <div className="accordion">
              {[
                { q: 'When should I start training my puppy?', a: 'You can start basic training as early as 8 weeks old. Keep sessions short and positive.' },
                { q: 'How long should training sessions be?', a: '5–10 minutes, 2–3 times per day works best for most puppies.' },
                { q: 'What treats are best for training?', a: 'Small, soft, low-calorie treats your puppy can eat quickly without losing focus.' },
              ].map((f) => (
                <details key={f.q}>
                  <summary><span className="acc-paw" aria-hidden="true">🐾</span> {f.q}</summary>
                  <div className="acc-body"><p>{f.a}</p></div>
                </details>
              ))}
            </div>
          </section>
        </article>

        {/* SIDEBAR */}
        <aside className="blog-sidebar" aria-label="Related content">
          <div className="side-card">
            <h3 className="side-title">Top Picks</h3>
            <ul className="side-list">
              <li>
                <img src="https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=80&q=80" alt="" />
                <div>
                  <p className="side-list-title">Best Puppy Food</p>
                  <p className="side-list-meta">Nutrient-rich &amp; vet approved</p>
                </div>
              </li>
              <li>
                <img src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=80&q=80" alt="" />
                <div>
                  <p className="side-list-title">Best Training Tools</p>
                  <p className="side-list-meta">Effective &amp; easy to use</p>
                </div>
              </li>
              <li>
                <img src="https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=80&q=80" alt="" />
                <div>
                  <p className="side-list-title">Chew Toys</p>
                  <p className="side-list-meta">Safe &amp; durable picks</p>
                </div>
              </li>
            </ul>
            <a href="#" className="btn btn-primary side-cta">View All Picks →</a>
          </div>

          <div className="side-card">
            <h3 className="side-title">Helpful Tools</h3>
            <a href="#" className="tool-row">
              <span className="tool-row-icon" aria-hidden="true">🧮</span>
              <div>
                <p className="tool-row-title">Pet Food Calculator</p>
                <p className="tool-row-meta">Find the perfect portion size for your pet.</p>
              </div>
              <span className="tool-row-arrow" aria-hidden="true">→</span>
            </a>
            <a href="#" className="tool-row">
              <span className="tool-row-icon" aria-hidden="true">📅</span>
              <div>
                <p className="tool-row-title">Pet Age Calculator</p>
                <p className="tool-row-meta">Convert your pet's age into human years.</p>
              </div>
              <span className="tool-row-arrow" aria-hidden="true">→</span>
            </a>
          </div>

          <div className="side-card side-card--news">
            <h3 className="side-title">Join Our Newsletter <span className="news-icon" aria-hidden="true">✉️</span></h3>
            <p>Get the latest pet care tips &amp; exclusive guides straight to your inbox.</p>
            <NewsletterForm id="side-email" buttonLabel="Subscribe" className="news-form side-news-form" />
            <small className="side-news-note">⊘ No spam. Unsubscribe anytime.</small>
          </div>

          <div className="side-card side-quote">
            <img className="side-quote-img" src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=240&q=80" alt="" loading="lazy" />
            <blockquote>
              <p>"Every puppy deserves love, patience, and a good guide."</p>
            </blockquote>
          </div>
        </aside>
      </div>

      {/* ============ RELATED ============ */}
      <section className="container related">
        <h2>You Might Also Like</h2>
        <div className="related-grid">
          {[
            { img: 'https://images.unsplash.com/photo-1558788353-f76d92427f16?w=400&q=80', tag: 'TRAINING', tagCls: 'tag--training', title: 'How to Stop Leash Pulling: A Step-by-Step Guide', meta: 'May 11, 2024 · 6 min read' },
            { img: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&q=80', tag: 'HEALTH', tagCls: 'tag--health', title: 'Signs Your Cat Might Be Stressed (And What to Do)', meta: 'May 9, 2024 · 7 min read' },
            { img: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400&q=80', tag: 'FOOD', tagCls: 'tag--food', title: "Human Foods Dogs Can (and Can't) Eat", meta: 'May 7, 2024 · 5 min read' },
            { img: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80', tag: 'CARE', tagCls: 'tag--care', title: 'Daily Grooming Routine for a Happy, Healthy Dog', meta: 'May 6, 2024 · 6 min read' },
          ].map((p) => (
            <article key={p.title} className="post-card">
              <a href="#"><img src={p.img} alt="" loading="lazy" /></a>
              <span className={`tag ${p.tagCls}`}>{p.tag}</span>
              <h3><a href="#">{p.title}</a></h3>
              <p className="post-meta">{p.meta}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============ COMMENT CTA ============ */}
      <section className="container">
        <div className="comment-cta">
          <img src="/assets/images/compare-bulldog.png" alt="" className="comment-cta-img" />
          <div className="comment-cta-copy">
            <h3>Have questions or tips to share?</h3>
            <p>Join our community of pet parents in the comments below!</p>
          </div>
          <a href="#" className="btn btn-primary comment-cta-btn">Join the Conversation 💬</a>
        </div>
      </section>
    </div>
  );
}
