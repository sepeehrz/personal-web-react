import Box from './box/index';
import {Element} from 'react-scroll';
import styles from './index.module.scss';
import TitleSection from '@app/ui/components/sectionTitle';

function Experience() {
  return (
    <>
      <Element name='experience' className={styles.experience}>
        <div className='container'>
          <TitleSection
            title='Experience'
            subtitle='مسیر حرفه‌ای من در دنیای توسعه نرم‌افزار'
          />
          <div className={styles.experienceItems}>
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

export default Experience;
