import React, { useState , useEffect } from 'react'
import styles from "./Navbar.module.css";
import logo from "./../assets/logo.png"
import { RxHamburgerMenu} from "react-icons/rx";
import { IoIosClose } from "react-icons/io";

export default function Navbar() {
  const[click,setclick]= useState(false)
  const handelclick=()=> setclick(!click)
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) { 
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

return (
<div  className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
<nav  >
<div className={styles.logonav}>
          <a href=""><img src={logo} alt="Logo"/></a>
        </div>
        <div className={styles.burgericon} onClick={handelclick}>
          {click?<IoIosClose size={35}/>:
          <RxHamburgerMenu size={30} />}
        </div>
          <ul className={click ? `${styles.navUl} ${styles.active}` : styles.navUl}>
            <li className={styles.navItem}><a href="#hero">Home</a></li>
            <li className={styles.navItem}><a href="#about">About</a></li>
            <li className={styles.navItem}><a href="#testimonials">Testimonials</a></li>
            <li className={styles.navItem}><a href="#demo">Demo</a></li>
          </ul>
    </nav>
    </div>
  )
}
