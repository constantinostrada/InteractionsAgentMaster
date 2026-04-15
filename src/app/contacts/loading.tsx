import styles from './loading.module.css';

export default function ContactsLoading() {
  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.skeletonTitle} />
          <div className={styles.skeletonButton} />
        </div>
        <ul className={styles.list}>
          {Array.from({ length: 5 }).map((_, i) => (
            <li key={i} className={styles.card}>
              <div className={styles.avatar} />
              <div className={styles.info}>
                <div className={styles.skeletonName} />
                <div className={styles.skeletonMeta} />
              </div>
              <div className={styles.skeletonBadge} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
