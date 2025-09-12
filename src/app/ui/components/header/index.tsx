import {useEffect, useState} from 'react';
import styles from './index.module.scss';
import Icon from '@app/ui/components/icon';
import {Link} from 'react-scroll';

type IconName = React.ComponentProps<typeof Icon>['icon'];

interface MenuItem {
  title: string;
  icon: IconName;
  to: string;
}

function Header() {
  const items: MenuItem[] = [
    {title: 'خانه', icon: 'house', to: 'home'},
    {title: 'درباره من', icon: 'user', to: 'aboutme'},
    {title: 'تجربیات', icon: 'briefcase', to: 'experience'},
    {title: 'پروژه ها', icon: 'code', to: 'projects'},
    {title: 'تماس', icon: 'mail', to: 'contactus'}
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  function setActive(index: number): void {
    setActiveIndex(index);
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.sticky : ''}`}>
      <nav aria-label='Main navigation'>
        <ul className={styles.menu}>
          {items.map((item, index) => (
            <li
              key={index}
              className={activeIndex === index ? styles.active : ''}>
              <Link
                to={item.to}
                spy={true}
                smooth={true}
                offset={-120}
                duration={700}
                isDynamic={true}
                onClick={() => setActive(index)}>
                <span>
                  <Icon
                    icon={item.icon}
                    color={activeIndex === index ? '#1d4ed8' : '#111827'}
                    size={16}
                  />
                </span>
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
