import { navItems, type PageId } from '../data'
import { Icon } from './Icon'
import './Nav.css'

export function Nav({
  active,
  onNavigate,
}: {
  active: PageId
  onNavigate: (id: PageId) => void
}) {
  return (
    <nav className="site-nav" aria-label="Primary">
      <ul className="site-nav__list">
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={`site-nav__btn${active === item.id ? ' is-active' : ''}`}
              onClick={() => onNavigate(item.id)}
              aria-current={active === item.id ? 'page' : undefined}
            >
              <span className="site-nav__icon" aria-hidden="true">
                <Icon name={item.icon} size={14} />
              </span>
              <span className="site-nav__label">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
