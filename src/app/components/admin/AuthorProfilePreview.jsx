import Image from 'next/image';
import Panel from './Panel';
import styles from './AuthorProfilePreview.module.css';

export default function AuthorProfilePreview({ profile }) {
  return (
    <Panel title="Live preview" description="How your author card appears on the website.">
      <article className={styles.card}>
        {profile.portraitUrl ? (
          <img src={profile.portraitUrl} alt="" className={styles.portrait} />
        ) : (
          <Image
            src="/admin/author-portrait.png"
            alt=""
            width={96}
            height={96}
            className={styles.portrait}
          />
        )}
        <div className={styles.text}>
          <h3 className={styles.name}>{profile.name || 'Your name'}</h3>
          <p className={styles.tagline}>{profile.tagline}</p>
          <p className={styles.bio}>{profile.bio}</p>
        </div>
      </article>
    </Panel>
  );
}
