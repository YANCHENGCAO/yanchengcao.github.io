import { publications, type Publication } from '../data'
import { Icon } from '../components/Icon'
import './Publication.css'

function groupByYear(pubs: Publication[]) {
  const sorted = [...pubs].sort((a, b) => b.year - a.year)
  const groups: { year: number; items: Publication[] }[] = []
  for (const pub of sorted) {
    const last = groups[groups.length - 1]
    if (last && last.year === pub.year) last.items.push(pub)
    else groups.push({ year: pub.year, items: [pub] })
  }
  return groups
}

export function PublicationPage() {
  const groups = groupByYear(publications.filter((p) => !p.minor))
  const minorPubs = publications.filter((p) => p.minor)

  return (
    <section id="publication" className="pub-page" aria-labelledby="publication-heading">
      <header className="pub-page__header">
        <h2 id="publication-heading" className="pub-page__title">
          Publications
          <Icon name="link" size={18} className="pub-page__title-icon" />
        </h2>
        <div className="pub-page__intro">
          <p className="pub-page__updated">(Last updated: 2026/10)</p>
        </div>
      </header>

      {groups.map((group) => (
        <section key={group.year} className="pub-year">
          <h2 className="pub-year__label">{group.year}</h2>
          <ul className="pub-list">
            {group.items.map((pub) => (
              <li key={pub.title} className="pub-item">
                <div className="pub-item__media">
                  {pub.image ? (
                    <img src={pub.image} alt="" loading="lazy" />
                  ) : (
                    <div className="pub-item__placeholder" aria-hidden="true">
                      {pub.venueShort}
                    </div>
                  )}
                </div>
                <div className="pub-item__body">
                  <a
                    className="pub-item__title"
                    href={pub.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {pub.title}
                  </a>
                  <p className="pub-item__authors">
                    {pub.authors.map((author, i) => {
                      const isCoFirst = Boolean(
                        pub.coFirstAuthors && i < pub.coFirstAuthors,
                      )
                      const label = (
                        <>
                          {author}
                          {isCoFirst && (
                            <sup className="pub-item__cofirst">*</sup>
                          )}
                        </>
                      )
                      return (
                        <span key={author}>
                          {i > 0 && ', '}
                          {author === pub.highlightAuthor ? (
                            <em>{label}</em>
                          ) : (
                            label
                          )}
                        </span>
                      )
                    })}
                  </p>
                  {pub.coFirstAuthors ? (
                    <p className="pub-item__cofirst-note">
                      * indicates equal contribution
                    </p>
                  ) : null}
                  <p className="pub-item__meta">
                    <a
                      href={pub.pdf ?? pub.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {pub.pdf ? '[PDF]' : '[Link]'}
                    </a>
                    <span>({pub.venue})</span>
                  </p>
                  <ul className="pub-item__tags">
                    {pub.tags.map((tag) => (
                      <li key={tag} className="pub-item__tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {minorPubs.length > 0 && (
        <details className="pub-minor">
          <summary className="pub-minor__summary">
            Earlier work outside HCI ({minorPubs.length})
          </summary>
          <ul className="pub-minor__list">
            {minorPubs.map((pub) => (
              <li key={pub.title} className="pub-minor__item">
                <a
                  className="pub-minor__title"
                  href={pub.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {pub.title}
                </a>
                <p className="pub-minor__authors">
                  {pub.authors.map((author, i) => (
                    <span key={author}>
                      {i > 0 && ', '}
                      {author === pub.highlightAuthor ? (
                        <em>{author}</em>
                      ) : (
                        author
                      )}
                    </span>
                  ))}
                </p>
                <p className="pub-minor__meta">
                  {pub.venue}, {pub.year}
                </p>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  )
}
