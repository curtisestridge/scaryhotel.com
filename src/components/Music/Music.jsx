import styles from './Music.module.css';

// To add a new release:
// 1. Go to the album/track on scaryhotel.bandcamp.com
// 2. Click Share → Embed
// 3. Copy the album ID from the embed URL (the number after "album=")
// 4. Add a new entry to this array

const releases = [
  {
    id: 1,
    title: 'Latest Release',
    // Replace ALBUM_ID with the number from your Bandcamp embed code
    embedId: 'ALBUM_ID',
    type: 'album',
  },
];

const Music = () => {
  return (
    <section className={styles.music} id="music">
      <div className={styles.container}>
        {releases.map((release) => (
          <div key={release.id} className={styles.release}>
            <iframe
              className={styles.player}
              src={`https://bandcamp.com/EmbeddedPlayer/${release.type}=${release.embedId}/size=large/bgcol=000000/linkcol=ffffff/artwork=small/transparent=true/`}
              seamless
              title={release.title}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Music;
