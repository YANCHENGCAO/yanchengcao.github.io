import { newsItems } from '../data'
import './NewsList.css'

const MONTHS = [
  'Jan.',
  'Feb.',
  'Mar.',
  'Apr.',
  'May.',
  'Jun.',
  'Jul.',
  'Aug.',
  'Sep.',
  'Oct.',
  'Nov.',
  'Dec.',
]

function parseNewsDate(date: string) {
  const [year, month] = date.split('.')
  const monthIndex = Number(month) - 1
  return {
    monthLabel: MONTHS[monthIndex] ?? month,
    yearShort: year.slice(-2),
    datetime: `${year}-${month?.padStart(2, '0') ?? '01'}`,
  }
}

export function NewsList() {
  return (
    <div className="news-box">
      <ul className="news-box__list">
        {newsItems.map((item) => {
          const { monthLabel, yearShort, datetime } = parseNewsDate(item.date)
          return (
            <li key={`${item.date}-${item.text}`} className="news-box__item">
              <time className="news-box__date" dateTime={datetime}>
                <span className="news-box__date-month">{monthLabel}</span>
                <span className="news-box__date-slash" aria-hidden="true" />
                <span className="news-box__date-year">{yearShort}</span>
              </time>
              <p className="news-box__text">{item.text}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
