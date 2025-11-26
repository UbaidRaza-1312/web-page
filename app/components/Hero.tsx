
import Button from './Button';
import DecorativeElements from './DecorativeElements';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <div className={`${styles.hero} fadeIn`}>
      <h1 className={styles.title}>
        A new era
        <br />
        of imagination
      </h1>
      <p className={styles.subtitle}>
        Discover a whole new world of skills and tools
        <br />
        designed to put your imagination to work.
      </p>
      <div className={styles.buttons}>
        <Button variant="primary">Start designing for free</Button>
        <Button variant="secondary">Explore our launches</Button>
      </div>
      <DecorativeElements />
    </div>
  );
};

export default Hero;
