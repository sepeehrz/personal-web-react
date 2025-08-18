import styles from './index.module.scss';
import FormBox from './formBox/index';
import Information from './information/index';
function Contactus() {
  return (
    <>
      <div className={styles.contactus}>
        <div className='container'>
          <div className={styles.title}>Contact us</div>
          <div className={styles.subtitle}>
            آماده شروع پروژه بعدی هستید؟ بیایید درباره ایده‌تان صحبت کنیم
          </div>
          <div className={styles.content}>
            <Information />
            <FormBox />
          </div>
        </div>
      </div>
    </>
  );
}

export default Contactus;
