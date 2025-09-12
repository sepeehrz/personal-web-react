import {useEffect, useState} from 'react';
import styles from './index.module.scss';
import Icon from '@app/ui/components/icon';

type IconName = React.ComponentProps<typeof Icon>['icon'];

interface MenuItem {
  title: string;
  icon: IconName;
}

function Header() {
  const items: MenuItem[] = [
    {
      title: 'خانه',
      icon: 'house'
    },
    {
      title: 'درباره من',
      icon: 'user'
    },
    {
      title: 'تجربیات',
      icon: 'briefcase'
    },
    {
      title: 'پروژه ها',
      icon: 'code'
    },
    {
      title: 'تماس',
      icon: 'mail'
    }
  ];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  function setActive(index: number): void {
    setActiveIndex(index);
  }

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.sticky : ''}`}>
        <ul className={styles.menu}>
          {items.map((item, index) => (
            <li
              className={activeIndex === index ? styles.active : ''}
              key={index}
              onClick={() => setActive(index)}>
              <span>
                <Icon
                  icon={item.icon}
                  color={activeIndex === index ? '#1d4ed8' : '#111827'}
                  size={16}
                />
              </span>
              {item.title}
            </li>
          ))}
        </ul>
      </header>
    </>
  );
}

export default Header;
