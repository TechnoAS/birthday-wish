"use client";
import React from "react";
import { motion } from "framer-motion";
import styles from "./Gallery.module.css";
import Image from "next/image";

export default function Gallery() {
    return (
        <section id="gallery" className={styles.gallerySection}>
            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1 }}
            >
                <h2 className={styles.title}>Beautiful Moments</h2>
                <p className={styles.subtitle}>With the most precious person in my life</p>
            </motion.div>

            <div className={styles.frameContainer}>
                <motion.div
                    className={`${styles.photoFrame} glass`}
                    initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, type: "spring" }}
                >
                    <div className={styles.imageWrapper}>
                        <Image
                            src="/risha_photo.png"
                            alt="Risha"
                            fill
                            className={styles.image}
                            priority
                        />
                    </div>
                    <div className={styles.caption}>
                        <h3>Happy Birthday, My Love ❤️</h3>
                        <p>Every moment with you is a gift.</p>
                    </div>
                </motion.div>
            </div>

            <motion.div
                className={styles.letterSection}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, delay: 0.5 }}
            >
                <p className={styles.letterText}>
                    My dearest Risha,<br /><br />
                    On this special day, I just want to remind you how deeply loved and appreciated you are.
                    Your smile brings me Endless Joy and your kindness warms my heart.
                    May your 23rd birthday be as beautiful, elegant, and special as you are.
                    <br /><br />
                    Forever yours.
                </p>
            </motion.div>
        </section>
    );
}
