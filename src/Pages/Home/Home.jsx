import "./home.css";
import Navbar from "../../components/Navbar/Navbar";
import heroPanenr from "../../assets/hero_banner.jpg";
import heroTitle from "../../assets/hero_title.png";
import playIcon from "../../assets/play_icon.png";
import infoIcon from "../../assets/info_icon.png";
import TitleCards from "../../components/TitleCards.jsx/TitleCards";
import Footer from "../../components/Footer/Footer";

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <div className="hero">
        <img src={heroPanenr} alt="" className="bannerImg" />
        <div className="hero-caption">
          <img src={heroTitle} alt="" className="captionImg" />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni, at
            aut Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni,
            at aut
          </p>
          <div className="hero-btns">
            <button className="btn">
              <img src={playIcon} alt="" />
              play
            </button>
            <button className="btn dark-btn">
              <img src={infoIcon} alt="" />
              More Info
            </button>
          </div>
        </div>
      </div>
      <div className="moreCards">
        <TitleCards title={"BlockBouster Movies"} category={"top_rated"}/>
        <TitleCards title={"Onlu on NetFlix"} category={"popular"}/>
        <TitleCards title={"UpComing"}  category={"upcoming"}/>
        <TitleCards title={"Top Pics for you"} />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
