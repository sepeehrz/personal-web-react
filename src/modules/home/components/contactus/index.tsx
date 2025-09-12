import {Element} from 'react-scroll';
import FormBox from './formBox/index';
import styles from './index.module.scss';
import Information from './information/index';
import TitleSection from '@app/ui/components/sectionTitle';

function Contactus() {
  return (
    <>
      <Element name='contactus' className={styles.contactus}>
        <div className='container'>
          <TitleSection
            title='Contact us'
            titleClass={styles.title}
            subTitleClass={styles.subtitle}
            subtitle='آماده شروع پروژه بعدی هستید؟ بیایید درباره ایده‌تان صحبت کنیم'
          />
          <div className={styles.content}>
            <Information />
            <FormBox />
          </div>
        </div>
      </Element>
    </>
  );
}

export default Contactus;
