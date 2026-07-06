import React from "react";
import styles from "./Testimonials.module.css";
import user1 from "./../assets/user1.jpeg";
import user2 from "./../assets/user2.jpeg";
import user3 from "./../assets/user3.jpeg";
export default function Testimonials() {
  return (
    <div className={styles.testimonials} id="testimonials">
      <div className={styles.container}>
        <div className={styles.testcontent}>
            <h1>Testimonials</h1>
            <span className="line"></span>
            <div className={styles.cards}>
          <div className={styles.card}>
            <img src={user1} alt="user1" />
            <p>
              It is not every day that you come across a passionate and
              trustworthy financial advisor. John Doe is true professional who
              does his work really well. Thanks John!
            </p>
            <p>
              <span>Johnson.M.J.</span>
            </p>
            <p>Director of "Financial Times"</p>
          </div>
          <div className={styles.card}>
            <img src={user2} alt="user1" />
            <p>
              In just 2 very short meetings with John he managed to find the
              solution personally catered to my situation and expectations.
              Punctual, well informed and very reliable.
            </p>
            <p>
              <span>Carol Harper</span>
            </p>
            <p>Director at Risktec Solutions Ltd</p>
          </div>
          <div className={styles.card}>
            <img src={user3} alt="user3" />
            <p>
              A very professional financial advisor, who is true to his word.
              John has demonstrated a high amount of integrity in the time I
              have known him, and he is fast to respond 
            </p>
            <p>
              <span>Snow.J.R.</span>
            </p>
            <p>Managing Director of BPW Global</p>
          </div>
            </div>
        </div>
      </div>
    </div>
  );
}
