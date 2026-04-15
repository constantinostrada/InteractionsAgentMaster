import styles from './loading.module.css';

export default function ContactDetailLoading() {
  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.breadcrumb}>
          <div className={styles.skeletonBreadcrumb} />
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.tabs}>
              <div className={styles.skeletonTab} />
              <div className={styles.skeletonTab} />
            </div>
          </div>

          <div className={styles.cardBody}>
            <div className={styles.headerRow}>
              <div className={styles.skeletonAvatar} />
              <div className={styles.headerInfo}>
                <div className={styles.skeletonName} />
                <div className={styles.skeletonMeta} />
                <div className={styles.skeletonBadge} />
              </div>
            </div>

            <div className={styles.section}>
              <div className={styles.skeletonSectionTitle} />
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className={styles.skeletonRow} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
