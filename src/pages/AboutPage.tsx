import { useEffect } from 'react'
import SiteFooter from '../components/SiteFooter'
import { images } from '../config/assets'

export default function AboutPage() {
  useEffect(() => {
    document.title = '关于 | 日常 Nichijou'
  }, [])

  return (
    <div className="page-root about-page">
      <div
        className="about-backdrop"
        style={{ backgroundImage: `url(${images.outside})` }}
        aria-hidden="true"
      />
      <main className="page-content about-content">
        <section className="page-intro about-intro">
          <p className="page-kicker">ABOUT THIS LITTLE CORNER</p>
          <div className="about-title-row">
            <h1>关于日常</h1>
            <svg className="about-title-marks" viewBox="0 0 68 60" aria-hidden="true">
              <g
                fill="none"
                stroke="#ffd45f"
                strokeWidth="7"
                strokeLinecap="round"
              >
                <path d="M10 40 25 25" />
                <path d="M27 36 45 18" />
                <path d="M22 50 40 43" />
              </g>
            </svg>
          </div>
          <p className="about-tagline">平凡的日子，也值得认真收藏。</p>
        </section>

        <div className="about-grid">
          <div className="about-column about-column--main">
            <div className="about-lead">
              <p>这里是一个关于《日常》的小小角落。</p>
              <p>
                有熟悉的面孔，有那些让人忍不住笑出来的瞬间，也有一些看似平凡、却总能带来惊喜的日常。
              </p>
            </div>

            <section className="about-section">
              <h2>
                <svg className="about-note-icon" viewBox="0 0 60 60" aria-hidden="true">
                  <rect
                    x="11"
                    y="10"
                    width="30"
                    height="38"
                    rx="7"
                    fill="#eff8ff"
                    stroke="#3b6f9e"
                    strokeWidth="3"
                  />
                  <path
                    d="M19 8v6M28 8v6M37 8v6"
                    fill="none"
                    stroke="#3b6f9e"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M19 22h15M19 30h15M19 38h9"
                    fill="none"
                    stroke="#7fb3da"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="m42 13 6 6-19 19-8 2 2-8 19-19Z"
                    fill="#ffd45f"
                    stroke="#3b6f9e"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <path
                    d="m37 18 6 6"
                    fill="none"
                    stroke="#3b6f9e"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
                <span>为什么有这个网站？</span>
              </h2>
              <p>因为喜欢，所以想留下些什么。</p>
              <p>
                想把喜欢的角色放在身边，把那些有趣的瞬间重新拾起，也想亲手搭建一个属于《日常》的小小空间。
              </p>
              <p>它不是什么宏大的作品，只是一个慢慢生长的个人创作。</p>
            </section>
          </div>

          <div className="about-column about-column--notes">
            <section className="about-section">
              <h2>
                <span>关于这里</span>
              </h2>
              <p>这里会有角色、插画、一些小小的互动，以及与《日常》有关的记录。</p>
              <p>或许以后还会有更多有趣的东西。</p>
              <p>不必着急，慢慢来就好。</p>
            </section>

            <div className="about-outro">
              <p className="about-welcome">欢迎来到日常。</p>
              <p>今天也请多关照！</p>
            </div>
          </div>

          <aside className="about-cat" aria-label="黑车酱">
            <div className="cat-stage">
              <span className="cat-bubble">黑车酱</span>
              <svg className="cat-curve" viewBox="0 0 30 50" aria-hidden="true">
                <path
                  d="M20 2C26 16 20 32 4 42"
                  fill="none"
                  stroke="#7db0df"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M4 42 7 32M4 42 14 41"
                  fill="none"
                  stroke="#7db0df"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <svg className="cat-paw" viewBox="0 0 64 64" aria-hidden="true">
                <ellipse cx="32" cy="42" rx="13" ry="11" fill="#8cbde8" />
                <circle cx="15" cy="28" r="6" fill="#9bc8ee" />
                <circle cx="27" cy="18" r="6" fill="#9bc8ee" />
                <circle cx="41" cy="18" r="6" fill="#9bc8ee" />
                <circle cx="52" cy="28" r="6" fill="#9bc8ee" />
              </svg>
              <span className="cat-puddle" aria-hidden="true" />
              <img
                src={images.cat}
                width={768}
                height={1152}
                alt="系着红围巾的黑车酱"
              />
            </div>
            <p className="cat-caption">窗边观察员，偶尔值班。</p>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
