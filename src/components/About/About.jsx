import React from 'react'
import styles from "./About.module.css";
import aboutimg from "./../assets/john-doe.png"
export default function About() {
return (
    <div className={styles.about} id="about">
    <div className={styles.container}>
    <div className={styles.aboutcontent}>
        <div className={styles.aboutimg}>
        <img src={aboutimg} alt="John Doe portrait"/>
        </div>
        <div className={styles.textAbout}>
        <h2>About</h2>
        <span className="line"></span>
        <p>Intense is an International Financial Planning company with offices i n multiple jurisdictions over the world. Working with Intense gives me the ability to advise internat ional expatriates living in the middle east from where I live in USA.</p>
        <p>I am John Doe, a senior advisor for an independently owned financial planning company called Intense.</p>
        <button className={styles.button}>Explore More</button>
        </div>
</div>
    </div>
    </div>
)
}
