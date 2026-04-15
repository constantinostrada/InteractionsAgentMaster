import styles from './Hero.module.css';
import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.content}>
          <h1 className={styles.title}>
            Master Your Interactive Agents
          </h1>
          <p className={styles.description}>
            A powerful platform for managing, orchestrating, and optimizing
            interactive agents. Build intelligent systems that understand and
            respond to user interactions with precision and efficiency.
          </p>
          <div className={styles.actions}>
            <Button variant="primary" size="large">
              Get Started
            </Button>
            <Button variant="secondary" size="large">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}