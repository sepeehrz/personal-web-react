import Projects from '../components/projects/index';
import Introduce from '../components/introduce/index';
import Contactus from '../components/contactus/index';
import AboutMe from '../components/aboutMe/main/index';
import Experience from '../components/experience/index';

function HomePage() {
  return (
    <>
      <Introduce />
      <AboutMe />
      <Experience />
      <Projects />
      <Contactus />
    </>
  );
}

export default HomePage;
