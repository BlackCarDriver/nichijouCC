import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import SiteFooter from '../components/SiteFooter'
import { images } from '../config/assets'

export default function AboutPage() {
  useEffect(() => {
    document.title = '关于 | 日常 Nichijou'
  }, [])

  return (
    <div className="page-root">
      <main className="page-content">
        <section className="page-intro">
          <p className="page-kicker">ABOUT THIS SITE</p>
          <h1>关于日常</h1>
          <p>这是一个送给《日常》的小小角落，也是一次从静态画面出发的练习。</p>
        </section>

        <div className="about-grid">
          <article className="about-card">
            <h2>这里有怎样的日常？</h2>
            <p>
              教室的窗边、伸手指向窗外的少女、并排坐着的朋友、窗外的樱花与教学楼，还有右下角总在值班的黑猫。
              <br />
              第一期先把它们安静地放在同一张画面里。
            </p>
            <p>
              未来想尝试加上轻轻摇动的树影和角色动作，让这个教室真正地“活”起来，但现在先保留这份安静也挺好。
            </p>
          </article>
          <aside className="about-side-card">
            <img src={images.cat} alt="系着红围巾的黑猫" />
            <div>
              <h2>坂本先生</h2>
              <p>窗边观察员，偶尔值班。</p>
            </div>
          </aside>
        </div>

        <div className="about-actions">
          <Link className="paper-button" to="/">
            回到窗边
          </Link>
          <Link className="paper-button paper-button--ghost" to="/blog">
            看看手记
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
