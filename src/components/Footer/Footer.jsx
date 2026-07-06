import React from 'react'
import styles from "./Footer.module.css"
export default function Footer() {
  return (
    <div className={styles.footercont}>
       <div className={styles.container}>
        <ul className={styles.nav}>
                    <li className={styles.navItem}><a href="">Home</a></li>
                    <li className={styles.navItem}><a href="">About</a></li>
                    <li className={styles.navItem}><a href="">Testimonials</a></li>
                    <li className={styles.navItem}><a href="">Demo</a></li>
                </ul>
                <div className={styles.bottom}>
                    <span className='line'></span>
                    <p>2020 Execute, Inc. All rights reserved</p>
                </div>
       </div>
    </div>
  )
}
