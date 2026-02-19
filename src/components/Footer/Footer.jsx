import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <nav className={styles.links}>
        <a href="https://scaryhotel.bandcamp.com/" target="_blank" rel="noopener noreferrer">bandcamp</a>
        <a href="https://www.facebook.com/scaryhotel" target="_blank" rel="noopener noreferrer">facebook</a>
        <a href="https://www.instagram.com/scaryhotel/" target="_blank" rel="noopener noreferrer">instagram</a>
        <a href="https://open.spotify.com/artist/35TNQn7maLih5dc83ZBWCp?si=IkiPafjCSNSaZXv-EG9Jyg" target="_blank" rel="noopener noreferrer">spotify</a>
      </nav>
    </footer>
  );
};

export default Footer;
