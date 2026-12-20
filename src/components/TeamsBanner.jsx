import styles from './TeamsBanner.module.css'

const PORTRAITS = [
  {
    src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    alt: 'Portrait of a researcher',
  },
  {
    src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    alt: 'Portrait of a researcher',
  },
  {
    src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    alt: 'Portrait of a researcher',
  },
  {
    src: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80',
    alt: 'Portrait of a researcher',
  },
  {
    src: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=600&q=80',
    alt: 'Portrait of a researcher',
  },
]

function PortraitTrack({ ariaHidden }) {
  return (
    <div className={styles.track} aria-hidden={ariaHidden ? 'true' : undefined}>
      {PORTRAITS.map((portrait, index) => (
        <div className={styles.tile} key={index}>
          <img
            className={styles.image}
            src={portrait.src}
            alt={ariaHidden ? '' : portrait.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
      ))}
    </div>
  )
}

export default function TeamsBanner() {
  return (
    <section className={styles.banner} aria-labelledby="teams-banner-heading">
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>Teams</p>
          <h2 id="teams-banner-heading" className={styles.title}>Meet the teams driving innovation</h2>
          <p className={styles.text}>
            Our teams advance the state of the art through research, systems engineering,
            and collaboration across Google.
          </p>
          <button type="button" className={styles.cta}>
            See our teams
          </button>
        </div>
        <div className={styles.media} aria-label="People from our teams">
          <div className={styles.marquee}>
            <PortraitTrack />
            <PortraitTrack ariaHidden />
          </div>
        </div>
      </div>
    </section>
  )
}
