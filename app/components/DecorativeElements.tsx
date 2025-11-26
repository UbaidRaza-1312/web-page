
import styles from './DecorativeElements.module.css';

const DecorativeElements = () => {
  return (
    <div className={styles.wrapper}>
      <div className={`${styles.shape} ${styles.shape1}`}>T</div>
      <div className={`${styles.shape} ${styles.shape2}`}></div>
      <div className={`${styles.shape} ${styles.shape3}`}></div>
      <div className={`${styles.shape} ${styles.shape4}`}></div>
    </div>
  );
};

export default DecorativeElements;
