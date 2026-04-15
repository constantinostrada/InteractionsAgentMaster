import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { Contacts } from '@/components/Contacts';
import { CONTACTS } from '@/data/contacts';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <Header />
      <Hero />
      <Features />
      <Contacts contacts={CONTACTS} />
    </main>
  );
}