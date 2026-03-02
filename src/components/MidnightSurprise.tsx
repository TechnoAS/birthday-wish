"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./MidnightSurprise.module.css";
import { Sparkles, Heart } from "lucide-react";
import confetti from "canvas-confetti";

export default function MidnightSurprise({ children }: { children: React.ReactNode }) {
    const [showSurprise, setShowSurprise] = useState(false);
    const [hasSeenSurprise, setHasSeenSurprise] = useState(false);

    useEffect(() => {
        // Check if the user has already seen the surprise this year
        const seenStorage = localStorage.getItem("risha_birthday_surprise_2026");
        if (seenStorage === "true") {
            setHasSeenSurprise(true);
            return;
        }

        const checkTime = () => {
            const now = new Date();
            // Target: March 23, any year, at exactly 00:00 (midnight)
            const isBirthdayMonth = now.getMonth() === 2; // 0-indexed, so 2 is March
            const isBirthdayDay = now.getDate() === 3;
            const isBirthdayHour = now.getHours() === 1;

            // If it's anytime on her birthday, and she hasn't seen it yet, show it!
            // You can also make this extremely strict by adding: && now.getMinutes() === 0
            if (isBirthdayMonth && isBirthdayDay && !hasSeenSurprise) {
                setShowSurprise(true);
                triggerCrackers();
            }
        };

        const triggerCrackers = () => {
            const duration = 5 * 1000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 10002 };

            const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

            const interval: any = setInterval(function () {
                const timeLeft = animationEnd - Date.now();

                if (timeLeft <= 0) {
                    return clearInterval(interval);
                }

                const particleCount = 50 * (timeLeft / duration);

                // Blast from two sides
                confetti({
                    ...defaults,
                    particleCount,
                    origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
                });
                confetti({
                    ...defaults,
                    particleCount,
                    origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
                });
            }, 250);
        };

        // Check immediately on load
        checkTime();

        // Then check every second
        const interval = setInterval(checkTime, 1000);
        return () => clearInterval(interval);
    }, [hasSeenSurprise]);

    const closeSurprise = () => {
        setShowSurprise(false);
        setHasSeenSurprise(true);
        localStorage.setItem("risha_birthday_surprise_2026", "true");
    };

    return (
        <>
            <AnimatePresence>
                {showSurprise && (
                    <motion.div
                        className={styles.overlay}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                    >
                        {/* Confetti / Sparkles effect */}
                        {[...Array(20)].map((_, i) => (
                            <motion.div
                                key={i}
                                className={styles.sparkle}
                                initial={{
                                    top: "-10%",
                                    left: `${Math.random() * 100}%`,
                                    scale: Math.random() * 0.5 + 0.5
                                }}
                                animate={{
                                    top: "110%",
                                    rotate: Math.random() * 360
                                }}
                                transition={{
                                    duration: Math.random() * 3 + 2,
                                    repeat: Infinity,
                                    ease: "linear",
                                    delay: Math.random() * 2
                                }}
                            >
                                <Sparkles color="var(--color-primary)" size={24} />
                            </motion.div>
                        ))}

                        <motion.div
                            className={`${styles.card} glass`}
                            initial={{ scale: 0.8, y: 50, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1, type: "spring" }}
                        >
                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className={styles.heartContainer}
                            >
                                <Heart size={60} fill="var(--color-primary)" color="var(--color-primary)" />
                            </motion.div>

                            <h2 className={styles.title}>Happy Birthday, My Love!</h2>
                            <div className={styles.bouquetContainer}>
                                <span className={styles.bouquet}>💐</span>
                            </div>
                            <p className={styles.message}>
                                It is officially March 3rd! The world became a far more beautiful place exactly 23 years ago.
                                Wishing you the most magical, romantic, and unforgettable birthday ever.
                            </p>
                            <p className={styles.signature}>- Yours</p>

                            <button onClick={closeSurprise} className={styles.closeBtn}>
                                Enter &rarr;
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
            {!showSurprise && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5 }}
                >
                    {children}
                </motion.div>
            )}
        </>
    );
}
