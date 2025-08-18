import styles from './index.module.scss';

function FormBox() {
  return (
    <>
      <div className={styles.form}>
        <div className={styles.field}>
          <span>Name</span>
          <input type='text' />
        </div>
        <div className={styles.field}>
          <span>Email</span>
          <input type='text' />
        </div>
        <textarea
          name='message'
          rows={10}
          cols={30}
          placeholder='Write your text'
          className={styles.textarea}
        />
        <button className={styles.send}>send message</button>
      </div>
    </>
  );
}

export default FormBox;
