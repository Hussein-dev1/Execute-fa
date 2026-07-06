import React from 'react'
import styles from "./Demo.module.css"
export default function Demo() {
return (
    <div className={styles.Demosec} id="demo">
    <div className={styles.container}>
        <div className={styles.DemoContent}>
        <div className={styles.DemoText}>
                    <p>More Than 100 Financial Planners,</p>
                    <p>One Philosophy</p>
                    <p>Every single one of our financial advisors receives rigorous training according to John Doe’s philosophy based on academic research (including that of a Nobel laureate in Economics) and Behavioral Finance.</p>
                    <button className={styles.button}>Get your free financial analysis</button>
                </div>
                <div className={styles.DemoVedio}>
                    <iframe width='570' height='320' src='https://www.youtube.com/embed/oeqP5JtihMA' title='Youtube video player' frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                </div>
        </div>
    </div>
    </div>
)
}
