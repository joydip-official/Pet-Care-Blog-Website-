import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { posts, categories } from '../data/posts.js';
import NewsletterForm from '../components/NewsletterForm.jsx';

const POSTS_PER_PAGE = 6;

export default function BlogList() {
  const [activeCat, setActiveCat] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('latest');
  const [visible, setVisible] = useState(POSTS_PER_PAGE);

  const featured = posts.find(p => p.featured) || posts[0];
  const trending = posts.filter(p => p.trending && p.slug !== featured.slug).slice(0, 4);

  const filtered = useMemo(() => {
    let list = posts.filter(p => p.slug !== featured.slug);
    if (activeCat !== 'all') list = list.filter(p => p.category === activeCat);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q)
      );
    }
    if (sort === 'oldest') list = [...list].reverse();
    if (sort === 'reading') list = [...list].sort((a, b) => parseInt(a.readTime) - parseInt(b.readTime));
    return list;
  }, [activeCat, query, sort, featured.slug]);

  // Reset visible count whenever filters change
  useEffect(() => { setVisible(POSTS_PER_PAGE); }, [activeCat, query, sort]);

  const visiblePosts = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;

  return (
    <div className="bloglist-page">
      {/* ===== Hero / Featured ===== */}
      <section className="bloglist-hero">
        <div className="container">
          <motion.div
            className="bloglist-hero-head"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow">
              <span className="eyebrow-dot" /> The PuppyCare Blog
            </span>
            <h1 className="bloglist-title">
              Stories, guides &amp; tips for<br />
              <span className="text-accent">happier, healthier pets</span>
              <span className="title-paw" aria-hidden="true">🐾</span>
            </h1>
            <p className="bloglist-sub">
              Expert-written articles on training, nutrition, behavior, and care &mdash;
              fresh insights every week from real pet parents and certified pros.
            </p>
          </motion.div>

          <motion.article
            className="featured-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <Link to={`/blog/${featured.slug}`} className="featured-media">
              <img src={featured.image} alt={featured.title} />
              <span className="featured-shine" aria-hidden="true" />
            </Link>
            <div className="featured-body">
              <div className="featured-tags">
                <span className={`tag tag-${featured.category}`}>{featured.tag}</span>
                <span className="featured-flag">★ Featured</span>
              </div>
              <h2 className="featured-title">
                <Link to={`/blog/${featured.slug}`}>{featured.title}</Link>
              </h2>
              <p className="featured-excerpt">{featured.excerpt}</p>
              <div className="featured-meta">
                <img src={featured.avatar} alt="" className="byline-avatar" />
                <div>
                  <div className="byline-author">{featured.author}</div>
                  <div className="byline-meta">{featured.date} &middot; {featured.readTime}</div>
                </div>
                <Link to={`/blog/${featured.slug}`} className="btn btn-primary featured-cta">
                  Read article →
                </Link>
              </div>
            </div>
            <span className="featured-blob featured-blob--a" aria-hidden="true" />
            <span className="featured-blob featured-blob--b" aria-hidden="true" />
          </motion.article>
        </div>
      </section>

      {/* ===== Toolbar ===== */}
      <section className="container bloglist-toolbar">
        <div className="search-wrap">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-3.5-3.5"/></svg>
          <input
            type="search"
            placeholder="Search articles, authors, topics…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            aria-label="Search blog posts"
          />
          {query && (
            <button className="search-clear" onClick={() => setQuery('')} aria-label="Clear search">×</button>
          )}
        </div>

        <div className="chip-row" role="tablist" aria-label="Filter by category">
          {categories.map(c => (
            <button
              key={c.id}
              role="tab"
              aria-selected={activeCat === c.id}
              className={`chip${activeCat === c.id ? ' is-active' : ''}`}
              style={activeCat === c.id ? { '--chip-color': c.color } : undefined}
              onClick={() => setActiveCat(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="sort-wrap">
          <label htmlFor="sort">Sort:</label>
          <select id="sort" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
            <option value="reading">Quick reads</option>
          </select>
        </div>
      </section>

      {/* ===== Main grid ===== */}
      <section className="container bloglist-grid">
        <div className="bloglist-results">
          <div className="results-head">
            <h2>{activeCat === 'all' ? 'Latest articles' : categories.find(c => c.id === activeCat)?.label}</h2>
            <span className="results-count">{filtered.length} article{filtered.length !== 1 ? 's' : ''}</span>
          </div>

          {visiblePosts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-emoji" aria-hidden="true">🐶</div>
              <h3>No articles found</h3>
              <p>Try adjusting your search or pick a different category.</p>
              <button className="btn btn-ghost" onClick={() => { setQuery(''); setActiveCat('all'); }}>Reset filters</button>
            </div>
          ) : (
            <motion.div className="posts-grid" layout>
              <AnimatePresence mode="popLayout">
                {visiblePosts.map((p, i) => (
                  <motion.article
                    key={p.slug}
                    className="post-tile"
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, delay: i * 0.04 }}
                    whileHover={{ y: -6 }}
                  >
                    <Link to={`/blog/${p.slug}`} className="post-tile-media">
                      <img src={p.image} alt="" loading="lazy" />
                      <span className={`tag tag-${p.category}`}>{p.tag}</span>
                    </Link>
                    <div className="post-tile-body">
                      <h3 className="post-tile-title">
                        <Link to={`/blog/${p.slug}`}>{p.title}</Link>
                      </h3>
                      <p className="post-tile-excerpt">{p.excerpt}</p>
                      <div className="post-tile-foot">
                        <img src={p.avatar} alt="" className="byline-avatar byline-avatar--sm" />
                        <span className="post-tile-author">{p.author}</span>
                        <span className="post-tile-dot">·</span>
                        <span className="post-tile-date">{p.readTime}</span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {hasMore && (
            <div className="load-more-wrap">
              <button className="btn btn-ghost load-more" onClick={() => setVisible(v => v + POSTS_PER_PAGE)}>
                Load more articles
              </button>
            </div>
          )}
        </div>

        {/* ===== Sidebar ===== */}
        <aside className="bloglist-sidebar" aria-label="Sidebar">
          <div className="side-card trending-card">
            <h3 className="side-title">🔥 Trending now</h3>
            <ol className="trending-list">
              {trending.map((t, idx) => (
                <li key={t.slug}>
                  <span className="trending-num">{String(idx + 1).padStart(2, '0')}</span>
                  <Link to={`/blog/${t.slug}`}>
                    <p className="trending-title">{t.title}</p>
                    <p className="trending-meta">{t.readTime} · {t.author}</p>
                  </Link>
                </li>
              ))}
            </ol>
          </div>

          <div className="side-card categories-card">
            <h3 className="side-title">📁 Browse by topic</h3>
            <ul className="cats-list">
              {categories.filter(c => c.id !== 'all').map(c => {
                const count = posts.filter(p => p.category === c.id).length;
                return (
                  <li key={c.id}>
                    <button
                      className={`cats-link${activeCat === c.id ? ' is-active' : ''}`}
                      onClick={() => { setActiveCat(c.id); window.scrollTo({ top: 600, behavior: 'smooth' }); }}
                    >
                      <span className="cats-dot" style={{ background: c.color }} />
                      <span className="cats-label">{c.label}</span>
                      <span className="cats-count">{count}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="side-card news-card">
            <div className="news-illustration" aria-hidden="true">
              <span className="news-paw news-paw--1">🐾</span>
              <span className="news-paw news-paw--2">🐾</span>
              <span className="news-emoji">📬</span>
            </div>
            <h3 className="news-card-title">Get the weekly digest</h3>
            <p>The best new pet care articles delivered every Monday.</p>
            <NewsletterForm id="bloglist-news" buttonLabel="Subscribe" successMsg="✓ Subscribed!" className="news-form bloglist-news-form" />
            <small className="news-card-note">⊘ Unsubscribe anytime.</small>
          </div>
        </aside>
      </section>
    </div>
  );
}
