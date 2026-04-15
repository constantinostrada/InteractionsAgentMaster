import styles from './Features.module.css';

const features = [
  {
    title: 'Intelligent Agent Management',
    description: 'Seamlessly manage multiple interactive agents with advanced orchestration capabilities.',
    icon: '🤖',
  },
  {
    title: 'Real-time Interactions',
    description: 'Handle user interactions in real-time with low latency and high reliability.',
    icon: '⚡',
  },
  {
    title: 'Scalable Architecture',
    description: 'Built to scale from prototype to production with enterprise-grade infrastructure.',
    icon: '📈',
  },
  {
    title: 'Advanced Analytics',
    description: 'Monitor agent performance and user interactions with comprehensive analytics.',
    icon: '📊',
  },
];

export function Features() {
  return (
    <section className={styles.features} id="features">
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Powerful Features</h2>
          <p className={styles.subtitle}>
            Everything you need to build and manage intelligent interactive systems
          </p>
        </div>
        <div className={styles.grid}>
          {features.map((feature, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.icon}>{feature.icon}</div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDescription}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}