import styles from './motion.module.css';

export default function Motion() {
  return <div className={styles.stage}>
    <object aria-hidden="true" tabIndex={-1} data="/chapter.svg" type="image/svg+xml" />
  </div>;
}
