import { profile } from '../data'
import { Icon } from '../components/Icon'
import { NewsList } from '../components/NewsList'
import './About.css'

function renderBioInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      const content = part.slice(2, -2)
      const isAccent =
        content === 'Fostering Well-being' || content === 'Change the Game'
      return (
        <strong
          key={i}
          className={isAccent ? 'about-section__accent' : undefined}
        >
          {content}
        </strong>
      )
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (linkMatch) {
      const [, label, href] = linkMatch
      return (
        <a key={i} href={href} target="_blank" rel="noreferrer">
          {label}
        </a>
      )
    }
    return <span key={i}>{part}</span>
  })
}

function isWelcomeLine(text: string) {
  return text.trim().startsWith('Hi, welcome to ')
}

export function AboutPage() {
  return (
    <div className="about-page">
      <header className="about-hero">
        <div className="about-hero__photo-wrap">
          <img
            className="about-hero__photo"
            src={profile.photo}
            alt={profile.name}
            width={248}
            height={268}
          />
        </div>
        <div className="about-hero__info">
          <h1 className="about-hero__name">{profile.name}</h1>
          <p className="about-hero__name-zh">{profile.nameZh}</p>
          <p className="about-hero__title">{profile.title}</p>
          <div className="about-hero__contact">
            <span className="about-hero__contact-label">Contact:</span>
            <a className="about-hero__email" href={`mailto:${profile.email}`}>
              {profile.emailDisplay}
            </a>
          </div>
          <ul className="about-hero__links">
            {profile.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                  title={link.label}
                >
                  <Icon name={link.icon} size={19} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section className="about-section about-section--bio" aria-labelledby="bio-heading">
        <h2 id="bio-heading" className="section-label">
          Bio
        </h2>
        <div className="about-section__body">
          {profile.bio.split('\n\n').map((para) => (
            <p
              key={para.slice(0, 32)}
              className={isWelcomeLine(para) ? 'about-section__welcome' : undefined}
            >
              {renderBioInline(para)}
            </p>
          ))}
        </div>
      </section>

      <section
        id="news"
        className="about-section about-section--news"
        aria-labelledby="news-heading"
      >
        <h2 id="news-heading" className="section-label">
          News
        </h2>
        <NewsList />
      </section>
    </div>
  )
}
