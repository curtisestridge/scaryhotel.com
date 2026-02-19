import React from 'react';
import styles from './Hero.module.css';

function Hero() {
  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <div className={styles.logo}>scary hotel</div>
      </header>

      <div className={styles.main}>
        <nav className={styles.socialLinks}>
          <a href="https://scaryhotel.bandcamp.com/" className={styles.socialLink} target="_blank" rel="noopener noreferrer">bandcamp</a>
          <a href="https://www.facebook.com/scaryhotel" className={styles.socialLink} target="_blank" rel="noopener noreferrer">facebook</a>
          <a href="https://www.instagram.com/scaryhotel/" className={styles.socialLink} target="_blank" rel="noopener noreferrer">instagram</a>
          <a href="https://open.spotify.com/artist/35TNQn7maLih5dc83ZBWCp?si=IkiPafjCSNSaZXv-EG9Jyg" className={styles.socialLink} target="_blank" rel="noopener noreferrer">spotify</a>
        </nav>
      </div>
    </section>
  );
}

export default Hero;
