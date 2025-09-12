import styles from './index.module.scss';
import Box from './box/index';
import TitleSection from '@app/ui/components/sectionTitle';

function Projects() {
  return (
    <>
      <div className={styles.projects}>
        <div className='container'>
          <TitleSection
            title='Projects'
            subtitle='نمونه‌ای از کارهای انجام شده و پروژه‌های موفق'
          />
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
