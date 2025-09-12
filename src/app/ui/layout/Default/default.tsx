import {Outlet} from 'react-router-dom';
import styles from './default.module.scss';
import Footer from '../../components/footer/index';
import Header from '../../components/header/index';

function DefaultLayout() {
  return (
    <>
      <section className={styles.main}>
        <Header />
        <Outlet />
        <Footer />
      </section>
    </>
  );
}

export default DefaultLayout;
