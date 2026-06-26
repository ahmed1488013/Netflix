import "./navbar.css";
import logo from "../../assets/logo.png";
import serch from "../../assets/search_icon.svg";
import bellicon from "../../assets/bell_icon.svg";
import profile from "../../assets/profile_img.png";
import caret from "../../assets/caret_icon.svg";
import { useEffect, useRef } from "react";
import { Logout } from "../../Firebase";

const Navbar = () => {
  const navRef = useRef();
  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY >= 80) {
        navRef.current.classList.add("nav-dark");
      } else {
        navRef.current.classList.remove("nav-dark");
      }
    });
  }, []);
  return (
    <div ref={navRef} className="navbar">
      <div className="Nabar-left">
        <img src={logo} alt="" />
        <ul>
          <li>Home</li>
          <li>TV Show</li>
          <li>Movies</li>
          <li>New and populer</li>
          <li>Mu List</li>
          <li>Brwoser By languages</li>
        </ul>
      </div>
      <div className="Nabar-right">
        <img src={serch} alt="" className="icons" />
        <p>Children</p>
        <img src={bellicon} alt="" className="icons" />
        <div className="Navbar-profile">
          <img src={profile} alt="" className="profile" />
          <img src={caret} alt="" />
          <div className="dropdown">
            <p onClick={()=>Logout()}>sign out of netflix</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
