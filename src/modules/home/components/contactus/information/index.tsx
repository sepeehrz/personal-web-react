import Icons from '@app/ui/components/icon';
import styles from './index.module.scss';

type IconName = React.ComponentProps<typeof Icons>['icon'];
interface MenuItem {
  icon: IconName;
  title: string;
  contact: string;
  backgroundColor: string;
}

function Information() {
  const information: MenuItem[] = [
    {
      icon: 'mail',
      title: 'email',
      contact: 'sepeehrz@gmail.com',
      backgroundColor: '#155dfc'
    },
    {
      icon: 'phone',
      title: 'phone',
      contact: '09373389140',
      backgroundColor: '#00a63e'
    },
    {
      icon: 'map-pin',
      title: 'location',
      contact: 'tehran,iran',
      backgroundColor: '#9810fa'
    }
  ];
  return (
    <>
      <div className={styles.information}>
        <div className={styles.title}>اطلاعات تماس</div>
        <div className={styles.subtitle}>
          آماده پاسخگویی به سوالات شما و شروع همکاری هستم. از طریق راه‌های زیر
          می‌توانید با من در ارتباط باشید.
        </div>
        {information.map((item, index) => (
          <div className={styles.box} key={index}>
            <div
              className={styles.icon}
              style={{backgroundColor: item.backgroundColor}}>
              <Icons icon={item.icon as never} color='#fff' />
            </div>
            <div className={styles.info}>
              <div className={styles.boxTitle}>{item.title}</div>
              <div className={styles.contact}>{item.contact}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Information;
