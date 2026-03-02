"use client";
import React, { useState, useRef, useEffect } from "react";
import { Play, Pause, Music } from "lucide-react";
import styles from "./MusicPlayer.module.css";

export default function MusicPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        // Attempt autoplay if browser allows
        if (audioRef.current) {
            audioRef.current.volume = 0.4;
            const playPromise = audioRef.current.play();
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    setIsPlaying(true);
                }).catch(() => {
                    // Auto-play was prevented by browser settings.
                    // Listen for the first user interaction anywhere on the document to start the music.
                    const handleFirstInteraction = () => {
                        if (audioRef.current) {
                            audioRef.current.play().then(() => setIsPlaying(true));
                        }
                        document.removeEventListener('click', handleFirstInteraction);
                        document.removeEventListener('touchstart', handleFirstInteraction);
                    };

                    document.addEventListener('click', handleFirstInteraction);
                    document.addEventListener('touchstart', handleFirstInteraction);
                });
            }
        }
    }, []);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <div className={styles.musicContainer}>
            <button
                onClick={togglePlay}
                className={`${styles.musicBtn} ${isPlaying ? styles.playing : ''}`}
                aria-label={isPlaying ? "Pause music" : "Play music"}
                title={isPlaying ? "Pause music" : "Play music"}
            >
                {isPlaying ? <Pause size={20} color="white" /> : <Music size={20} color="white" />}
            </button>
            <audio ref={audioRef} loop>
                <source src="/andriig-happy-birthday-471211.mp3" type="audio/mpeg" />
            </audio>
        </div>
    );
}
