import styles from './index.module.scss';
import IntroduceText from '../IntroduceText/index';
import Skills from '../skills/index';

function AboutMe() {
  return (
    <div className={styles.aboutMe}>
      <div className='container'>
        <div className={styles.title}>About Me</div>
        <div className={styles.content}>
          <IntroduceText />
          <Skills />
        </div>
      </div>
    </div>
  );
}

export default AboutMe;
