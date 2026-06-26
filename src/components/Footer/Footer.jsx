import "./Footer.css";
import youtube from "../../assets/youtube_icon.png";
import facebock from "../../assets/facebook_icon.png";
import twiter from "../../assets/twitter_icon.png";
import instgram from "../../assets/instagram_icon.png";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-icons">
        <img src={facebock} alt="" />
        <img src={instgram} alt="" />
        <img src={twiter} alt="" />
        <img src={youtube} alt="" />
      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help center</li>
        <li>Gift cards</li>
        <li>Medea center</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms Of Use</li>
        <li>Privacy</li>
        <li>Legal Notice</li>
        <li>Cookie Preferences</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
      </ul>
      <p className="CopyRight-text">&copy; 1997-2024 NetFlix, Inc.</p>
    </div>
  );
};

export default Footer;
