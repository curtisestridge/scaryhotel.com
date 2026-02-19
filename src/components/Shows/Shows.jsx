import 'show-dates/styles.css';
import styles from './Shows.module.css';

// Placeholder data — will be replaced by <ShowDates /> once Google Calendar is set up
const shows = [
  { id: 1, city: 'Dayton, OH', venue: "Blind Bob's", date: 'Apr. 11' },
];

const Shows = () => {
  return (
    <div className={styles.showsWrapper}>
      <section className="show-dates">
        <div className="show-dates__container">
          <ul className="show-dates__list">
            {shows.map((show) => (
              <li key={show.id} className="show-dates__item">
                <span className="show-dates__city">{show.city}</span>
                <div className="show-dates__details">
                  <span className="show-dates__venue">{show.venue}</span>
                  <span className="show-dates__dots" aria-hidden="true"></span>
                  <span className="show-dates__date">{show.date}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Shows;
