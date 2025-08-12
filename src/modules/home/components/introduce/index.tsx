import styles from './index.module.scss';
import Logo from '@app/ui/assets/images/logo_image.png';
import Icon from '@app/ui/components/icon/icon';

function Introduce() {
  return (
    <div className={styles.introduce}>
      <div className={styles.logo}>
        <img src={Logo} alt='' />
      </div>
      <div className={styles.title}>sepehr zarghami</div>
      <div className={styles.subtitle}>Software Developer</div>
      <div className={styles.description}>descrption</div>
      <div className={styles.actions}>
        <button className={styles.projects}> مشاهده پروژه ها</button>
        <button className={styles.contactus}>تماس با من</button>
      </div>
      <div className={styles.scrollDown}>
        <div className={styles.scrollText}>scroll</div>
        <Icon
          icon='chevron-down'
          className={styles.scrollIcon}
          color='#4a5565'
        />
      </div>
    </div>
  );
}

export default Introduce;
