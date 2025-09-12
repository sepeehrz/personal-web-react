import styles from './index.module.scss';
import Icon from '@app/ui/components/icon';

function IntroduceText() {
  const icons = [{}, {}, {}, {}];
  return (
    <div className={styles.IntroduceText}>
      <div className={styles.title}>skills</div>
      <div className={styles.text}>
        I have been working professionally in the programming field for almost
        5+ years. I have experience in implementing, developing and maintaining
        the projects of different companies. my main framework is vuejs and
        nuxtjs, and I have good experience in using these frameworks and tools
        related to them. I am sending you my resume to gain new experience and
        be effective in the company's progress. Hoping that we can work together
        and make a good experience.
      </div>
      <div className={styles.icons}>
        {icons.map(() => (
          <div className={styles.iconItem}>
            <div className={styles.iconShape}>
              <Icon icon='scan-eye' />
            </div>
            <div className={styles.iconText}>dsaasd</div>
          </div>
        ))}
      </div>
      <div className={styles.action}>
        <button className={styles.downloadCv}>Download CV</button>
      </div>
    </div>
  );
}

export default IntroduceText;
