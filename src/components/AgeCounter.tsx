"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./AgeCounter.module.css";

export default function AgeCounter() {
    const [mounted, setMounted] = useState(false);
    const [age, setAge] = useState({
        years: 0,
        months: 0,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        setMounted(true);
        const birthDate = new Date("2003-03-03T00:00:00");

        const calculateAge = () => {
            const now = new Date();

            let years = now.getFullYear() - birthDate.getFullYear();
            let months = now.getMonth() - birthDate.getMonth();
            let days = now.getDate() - birthDate.getDate();
            let hours = now.getHours() - birthDate.getHours();
            let minutes = now.getMinutes() - birthDate.getMinutes();
            let seconds = now.getSeconds() - birthDate.getSeconds();

            if (seconds < 0) { seconds += 60; minutes--; }
            if (minutes < 0) { minutes += 60; hours--; }
            if (hours < 0) { hours += 24; days--; }
            if (days < 0) {
                const previousMonth = new Date(now.getFullYear(), now.getMonth(), 0);
                days += previousMonth.getDate();
                months--;
            }
            if (months < 0) {
                months += 12;
                years--;
            }

            setAge({ years, months, days, hours, minutes, seconds });
        };

        calculateAge();
        const timer = setInterval(calculateAge, 1000);
        return () => clearInterval(timer);
    }, []);

    if (!mounted) return null; // Avoid hydration mismatch on first render

    return (
        <section className={styles.counterSection}>
            <motion.div
                className={styles.container}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1 }}
            >
                <h2 className={styles.title}>Time Earth Has Been Blessed With You</h2>
                <div className={styles.counterGrid}>
                    {Object.entries(age).map(([unit, value]) => (
                        <div key={unit} className={`${styles.timeBox} glass`}>
                            <span className={styles.value}>
                                {value.toString().padStart(2, '0')}
                            </span>
                            <span className={styles.unit}>{unit}</span>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
