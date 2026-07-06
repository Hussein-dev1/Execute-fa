import React from 'react'
import styles from "./Home.module.css";
export default function Home() {
  return (
  <div className={styles.hero} id='hero'>
  <div className={styles.texthero}>
    <p>Call us</p>
    <p>1-800-123-4567</p>
    <p>Because Money</p>
    <p>Doesnt come with instructions</p>
    <button className={styles.button}>FREE CONSULTATION</button>
    </div>
  </div>
  )
}
