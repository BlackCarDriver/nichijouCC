import { useEffect } from 'react'
import SceneStage from '../components/SceneStage'
import SiteFooter from '../components/SiteFooter'

export default function HomePage() {
  useEffect(() => {
    document.title = '日常 Nichijou | 这就是，日常。'
    document.body.classList.add('is-home')
    return () => document.body.classList.remove('is-home')
  }, [])

  return (
    <>
      <main className="scene" id="home" aria-label="日常的教室窗边">
        <SceneStage />
        <header className="layer title-layer" data-layer="main-title">
          <h1>这就是，日常。</h1>
          <svg className="title-rule" viewBox="0 0 340 25" aria-hidden="true" focusable="false">
            <path d="M1 23 Q142 -10 339 11 Q184 7 1 25Z" />
          </svg>
          <p>
            和《日常》一起，
            <br />
            开启一段奇妙的日常之旅吧！
          </p>
        </header>
        <SiteFooter overlay />
      </main>
    </>
  )
}
