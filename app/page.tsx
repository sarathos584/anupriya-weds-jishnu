import type { Metadata } from "next";
import styles from "./card.module.css";

const bride = "Anupriya";
const groom = "Jishnu";
const dateLabel = "January 24";
const venue = "Bride’s Home";
const mapUrl = "https://maps.app.goo.gl/jNXoaCbqdH2is8M8A?g_st=ii";

export const metadata: Metadata = {
  title: `${bride} & ${groom} · Wedding Invitation`,
  description: `Join us on ${dateLabel} at the bride’s home in Vilathapuram, Purameri.`,
  robots: { index: false, follow: false },
};

export default function WeddingCard() {
  return (
    <main className={styles.stage}>
      <article className={styles.card} aria-labelledby="couple-names">
        <div className={styles.frame} aria-hidden="true" />
        <div className={styles.florals} aria-hidden="true" />
        <div className={styles.content}>
          <header className={styles.heading}>
            <p className={styles.blessing}>You’re warmly invited</p>
            <div className={styles.ornament} aria-hidden="true"><span>✧</span></div>
            <h1 className={styles.names} id="couple-names">
              <span>{bride}</span>{" "}
              <span className={styles.ampersand}>&amp;</span>{" "}
              <span>{groom}</span>
            </h1>
          </header>

          <div className={styles.information}>
            <div className={styles.ornament} aria-hidden="true"><span>✧</span></div>
            <dl className={styles.details}>
              <div>
                <dt>Date</dt>
                <dd><time dateTime="01-24">{dateLabel}</time></dd>
              </div>
              <div>
                <dt>Ceremony time</dt>
                <dd>
                  <time dateTime="11:30">11:30 am</time> – <time dateTime="12:30">12:30 pm</time>
                </dd>
              </div>
              <div>
                <dt>Wedding venue</dt>
                <dd>{venue}</dd>
                <dd className={styles.secondary}>Elamthottathil (ho), Vilathapuram, Purameri</dd>
              </div>
            </dl>
            <a className={styles.directions} href={mapUrl}>
              View on map <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>
    </main>
  );
}
