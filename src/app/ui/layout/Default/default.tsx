import {Outlet} from 'react-router-dom';
import styles from './default.module.scss';
import Footer from '../../components/footer/index';
function DefaultLayout() {
  return (
    <>
      <section className={styles.main}>
        <Outlet />
        <Footer />
      </section>
    </>
  );
}

export default DefaultLayout;
