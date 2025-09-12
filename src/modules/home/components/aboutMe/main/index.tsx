import Skills from '../skills/index';
import styles from './index.module.scss';
import IntroduceText from '../IntroduceText/index';
import TitleSection from '@app/ui/components/sectionTitle';

function AboutMe() {
  return (
    <div className={styles.aboutMe}>
      <div className='container'>
        <TitleSection title='About Me' />
        <div className={styles.content}>
          <IntroduceText />
          <Skills />
        </div>
      </div>
    </div>
  );
}

export default AboutMe;
