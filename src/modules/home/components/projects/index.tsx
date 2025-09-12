import Box from './box/index';
import {Element} from 'react-scroll';
import styles from './index.module.scss';
import TitleSection from '@app/ui/components/sectionTitle';

function Projects() {
  return (
    <>
      <Element name='projects' className={styles.projects}>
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
      </Element>
    </>
  );
}

export default Projects;
