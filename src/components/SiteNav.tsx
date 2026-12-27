import { NavLink } from 'react-router-dom'
import { AboutIcon, BlogIcon, HomeIcon } from './NavIcons'

const links = [
  { to: '/', label: '首页', icon: <HomeIcon />, end: true },
  { to: '/blog', label: '博客', icon: <BlogIcon />, end: false },
  { to: '/about', label: '关于', icon: <AboutIcon />, end: false },
]

export default function SiteNav() {
  return (
    <nav className="nav-layer" aria-label="主导航">
      {links.map((link, index) => (
        <div className="nav-item" key={link.to}>
          {index > 0 && <i className="nav-divider" aria-hidden="true" />}
          <NavLink
            className="nav-link"
            to={link.to}
            end={link.end}
            aria-label={link.label}
            title={link.label}
          >
            {link.icon}
            <span className="nav-label">{link.label}</span>
          </NavLink>
        </div>
      ))}
    </nav>
  )
}
