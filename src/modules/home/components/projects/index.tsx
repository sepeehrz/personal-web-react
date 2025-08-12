import styles from './index.module.scss';
import Box from './box/index';

function Projects() {
  return (
    <>
      <div className={styles.projects}>
        <div className='container'>
          <div className={styles.title}>Projects</div>
          <div className={styles.subtitle}>
            نمونه‌ای از کارهای انجام شده و پروژه‌های موفق
          </div>
          <div className={styles.projectsItems}>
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

export default Projects;
