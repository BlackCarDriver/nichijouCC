import { Link } from 'react-router-dom'
import { images } from '../config/assets'
import SiteNav from './SiteNav'

export default function SiteHeader() {
  return (
    <header className="site-chrome">
      <Link className="brand-layer" to="/" aria-label="日常 Nichijou 首页">
        <img src={images.brandLogo} width={520} height={428} alt="日常 nichijou" />
      </Link>
      <SiteNav />
    </header>
  )
}
