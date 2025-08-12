import styles from './index.module.scss';
import Box from './box/index';

function Experience() {
  return (
    <>
      <div className={styles.experience}>
        <div className='container'>
          <div className={styles.title}>Experience</div>
          <div className={styles.subtitle}>
            مسیر حرفه‌ای من در دنیای توسعه نرم‌افزار
          </div>
          <div className={styles.experienceItems}>
            <Box />
            <Box />
            <Box />
            <Box />
          </div>
        </div>
      </div>
    </>
  );
}

export default Experience;
