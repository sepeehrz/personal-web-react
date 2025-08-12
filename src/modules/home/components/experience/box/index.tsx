import styles from './index.module.scss';
import Icon from '@app/ui/components/icon/icon';

function ExperienceBox() {
  return (
    <>
      <div className={styles.box}>
        <div className={styles.boxHeader}>
          <div className={styles.jobWrapper}>
            <div className={styles.logo}>
              <Icon icon='briefcase' color='#fff' size={32} />
            </div>
            <div className={styles.jobTitleWrapper}>
              <div className={styles.jobTitle}>Senior Full-Stack Developer</div>
              <div className={styles.company}>Tech Innovation Co.</div>
            </div>
          </div>
          <div className={styles.date}>
            <Icon icon='calendar-days' color='#4a5565' />
            <span>2022-present</span>
          </div>
        </div>
        <div className={styles.description}>
          توسعه رابط کاربری مدرن و واکنش‌گرا برای کلیه‌نت‌های مختلف. همکاری
          نزدیک با تیم طراحی UX/UI.
        </div>
        <div className={styles.technology}>
          <div className={styles.techTitle}>تکنولوژی‌های استفاده شده:</div>
          <div className={styles.techItems}>
            <div className={styles.item}>vuejs</div>
            <div className={styles.item}>reactjs</div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ExperienceBox;
