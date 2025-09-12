import styles from './index.module.scss';
import Box from './box/index';
import TitleSection from '@app/ui/components/sectionTitle';

function Experience() {
  return (
    <>
      <div className={styles.experience}>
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
      </div>
    </>
  );
}

export default Experience;
