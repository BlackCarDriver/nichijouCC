import { useEffect } from 'react'
import { blogList } from '../content/blogList'
import SiteFooter from '../components/SiteFooter'
import { images } from '../config/assets'

export default function BlogPage() {
  useEffect(() => {
    document.title = '博客 | 日常 Nichijou'
  }, [])

  return (
    <div className="page-root blog-page-root">
      <div
        className="blog-backdrop"
        style={{ backgroundImage: `url(${images.outside})` }}
        aria-hidden="true"
      />
      <main className="page-content">
        <section className="page-intro">
          <p className="page-kicker">NICHIJOU BLOG</p>
          <h1>日常手记</h1>
          <p>把平凡的小事写下来，于是每一天都有了被记住的理由。</p>
        </section>

        <div className="blog-grid">
          {blogList.map((post) => (
            <a className="post-card" key={post.file} href={`/blogs/${post.file}`}>
              <div className="post-meta">
                <span className="post-tag">{post.tag}</span>
                <time dateTime={post.date}>{post.date.replaceAll('-', '.')}</time>
              </div>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <span className="post-status">阅读全文 →</span>
            </a>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
