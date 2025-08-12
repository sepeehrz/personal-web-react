import styles from './index.module.scss';
import Icon from '@app/ui/components/icon/icon';

function ProjectsBox() {
  return (
    <>
      <div className={styles.box}>
        <div className={styles.header}>
          <Icon icon='code' color='#2563eb' />
        </div>
        <div className={styles.content}>
          <div className={styles.title}>سیستم مدیریت انبار</div>
          <div className={styles.description}>
            اپلیکیشن تحت وب برای مدیریت موجودی و فروش با داشبورد تحلیلی
          </div>
          <div className={styles.stacks}>
            <div>
              <Icon icon='code' />
              <div>html</div>
            </div>
            <div>
              <Icon icon='code' />
              <div>html</div>
            </div>
            <div>
              <Icon icon='code' />
              <div>html</div>
            </div>
          </div>
          <div className={styles.actions}>
            <button className={styles.projectsBtn}> مشاهده پروژه ها</button>
            <button className={styles.sourceBtn}>کد منبع</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProjectsBox;
