import styles from './index.module.scss';
import Icons from '@app/ui/components/icon/icon';
import Logo from '@app/ui/assets/images/logo_image.png';

function Footer() {
  return (
    <>
      <footer className={styles.footer}>
        <div className={styles.information}>
          <div className={styles.logo}>
            <img src={Logo} alt='' />
          </div>
          <div className={styles.info}>
            <div className={styles.name}>sepehr zarghami</div>
            <div className={styles.stack}>Software Developer</div>
          </div>
        </div>
        <div className={styles.description}>
          ساخت تجربه‌های دیجیتال فوق‌العاده با تکنولوژی‌های مدرن
        </div>
        <div className={styles.socials}>
          <a href='https://github.com/sepeehrz' target='_blank'>
            <Icons icon='github' />
          </a>
          <a href='https://www.linkedin.com/in/sepehr-zarghami' target='_blank'>
            <Icons icon='linkedin' />
          </a>
          <a href='https://www.instagram.com/sepeehrz' target='_blank'>
            <Icons icon='instagram' />
          </a>
          <a href='mailto:sepeehrz@gmail.com' target='_blank'>
            <Icons icon='mail' />
          </a>
        </div>
        <div className={styles.copyrights}>
          ©
          <a className={styles.name} href='https://sepeehrz.ir'>
            Sepehr&nbsp;
          </a>
          All Rights Reserved. Designed by&nbsp;
          <a className={styles.name} href='https://sepeehrz.ir'>
            Sepehr Zarghami.
          </a>
        </div>
      </footer>
    </>
  );
}

export default Footer;
