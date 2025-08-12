import styles from './index.module.scss';

function AboutMe() {
  const skills = [
    {
      skillTitle: 'front-end',
      items: [
        'dsasda',
        'sadsa',
        'sdadsadsa',
        'dsasda',
        'sadsa',
        'sdadsadsa',
        'dsasda',
        'sadsa',
        'sdadsadsa'
      ]
    },
    {
      skillTitle: 'back-end',
      items: ['333', '22', '22']
    },
    {
      skillTitle: 'front-end',
      items: [
        'dsasda',
        'sadsa',
        'sdadsadsa',
        'dsasda',
        'sadsa',
        'sdadsadsa',
        'dsasda',
        'sadsa',
        'sdadsadsa'
      ]
    },
    {
      skillTitle: 'back-end',
      items: ['333', '22', '22']
    },
    {
      skillTitle: 'front-end',
      items: [
        'dsasda',
        'sadsa',
        'sdadsadsa',
        'dsasda',
        'sadsa',
        'sdadsadsa',
        'dsasda',
        'sadsa',
        'sdadsadsa'
      ]
    },
    {
      skillTitle: 'back-end',
      items: ['333', '22', '22']
    },
    {
      skillTitle: 'front-end',
      items: [
        'dsasda',
        'sadsa',
        'sdadsadsa',
        'dsasda',
        'sadsa',
        'sdadsadsa',
        'dsasda',
        'sadsa',
        'sdadsadsa'
      ]
    },
    {
      skillTitle: 'back-end',
      items: ['333', '22', '22']
    },
    {
      skillTitle: 'front-end',
      items: [
        'dsasda',
        'sadsa',
        'sdadsadsa',
        'dsasda',
        'sadsa',
        'sdadsadsa',
        'dsasda',
        'sadsa',
        'sdadsadsa'
      ]
    },
    {
      skillTitle: 'back-end',
      items: ['333', '22', '22']
    },
    {
      skillTitle: 'front-end',
      items: [
        'dsasda',
        'sadsa',
        'sdadsadsa',
        'dsasda',
        'sadsa',
        'sdadsadsa',
        'dsasda',
        'sadsa',
        'sdadsadsa'
      ]
    },
    {
      skillTitle: 'back-end',
      items: ['333', '22', '22']
    }
  ];

  return (
    <div className={styles.wrapper}>
      <div className={styles.title}>skills</div>
      {skills.map((item, index) => (
        <div className={styles.skills} key={index}>
          <div className={styles.skillTitle}>{item.skillTitle}</div>
          <div className={styles.skillItems}>
            {item.items.map((skillItem, indx) => (
              <div className={styles.skill} key={indx}>
                {skillItem}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default AboutMe;
