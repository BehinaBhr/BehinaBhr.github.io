import "./Home.scss";
import { DocumentTitle } from "../../utils/utils";
import Summary from "../../components/Summary/Summary";
import Open from "../../components/Open/Open";
import Cards from "../../components/Cards/Cards";
import { Link } from "react-router-dom";

const Home = () => {
  DocumentTitle("Behina Bhr");
  return (
    <div className="home">
      <Summary />
      <section className="home__section">
        <h2 className="home__section-title">🔦 Spotlight</h2>
        <div className="home__section-content home__section-content--spotlight">
          A diligent, quick lifelong learner leveraging a unique, transferable
          skill set — honed across a well-rounded career journey blending
          psychology and software engineering — to create practical,
          people-centred solutions for diverse needs.
          <Link className="home__section-content-button" to="/about">
            <button>More About Me</button>
          </Link>
        </div>
      </section>

      <section className="home__section">
        <h2 className="home__section-title">💁🏻‍♀️ Expertise</h2>
        <div className="home__section-content home__section-content--expertise">
          My well-rounded expertise in psychology-informed problem-solving, user-centred digital support, inclusive school-age STEM education, and community program management is complemented by hands-on experience across diverse service-focused roles since 2019, alongside ongoing learning and academic studies. This equips me to be a valuable asset in a wide range of professional settings.
        </div>
        <Cards />
      </section>

        <Open />
    </div>
  );
};

export default Home;
