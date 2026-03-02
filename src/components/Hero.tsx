"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./Hero.module.css";
import { Heart } from "lucide-react";

export default function Hero() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <section className={styles.heroSection}>
            {/* Floating Hearts Animation */}
            {mounted && (
                <div className={styles.floatingHearts}>
                    {[...Array(15)].map((_, i) => (
                        <motion.div
                            key={i}
                            className={styles.heartWrapper}
                            initial={{ opacity: 0, y: "100vh", scale: Math.random() * 0.5 + 0.5 }}
                            animate={{
                                opacity: [0, 1, 0],
                                y: "-10vh",
                                x: Math.random() * 200 - 100
                            }}
                            transition={{
                                duration: Math.random() * 10 + 10,
                                repeat: Infinity,
                                delay: Math.random() * 5,
                                ease: "linear"
                            }}
                        >
                            <Heart size={24} className={styles.heartIcon} fill="var(--color-primary)" stroke="none" />
                        </motion.div>
                    ))}
                </div>
            )}

            <motion.div
                className={styles.content}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            >
                <motion.p
                    className={styles.date}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                >
                    March 23, 2026
                </motion.p>
                <motion.h1
                    className={styles.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8, duration: 1.5 }}
                >
                    Happy 23rd Birthday,<br />
                    <span className={styles.name}>Risha</span>
                </motion.h1>
                <motion.p
                    className={styles.subtitle}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                >
                    My beautiful girl. My entire world. <br />
                    Every moment since March 3, 2003 has been leading up to me loving you.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2, duration: 1 }}
                >
                    <a href="#gallery" className={styles.scrollBtn}>
                        Scroll for a surprise
                    </a>
                </motion.div>
            </motion.div>
        </section>
    );
}
