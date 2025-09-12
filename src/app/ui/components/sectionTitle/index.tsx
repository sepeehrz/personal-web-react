import styles from './index.module.scss';

interface IProps {
  title: string;
  subtitle?: string;
  titleClass?: string;
  subTitleClass?: string;
}
function TitleSection({title, titleClass, subtitle, subTitleClass}: IProps) {
  return (
    <>
      <div className={`${styles.title} ${titleClass ?? ''}`}>{title}</div>
      {subtitle && (
        <div className={`${styles.subtitle} ${subTitleClass ?? ''}`}>
          {subtitle}
        </div>
      )}
    </>
  );
}

export default TitleSection;
