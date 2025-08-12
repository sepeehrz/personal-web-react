import { Outlet } from "react-router-dom";
import styles from "./default.module.scss";

function DefaultLayout() {
  return (
    <>
      <section className={styles.main}>
        <Outlet />
      </section>
    </>
  );
}

export default DefaultLayout;
