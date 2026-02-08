import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
const Welcome = () => {
    // Logic presence Logic
    const [showWelcome, setShowWelcome] = useState(true);
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowWelcome(false);
        }, 1500);

        return () => clearTimeout(timer);    // kill the repeated rendering page
    }, []);

    return (
        <AnimatePresence>
            {showWelcome && (
                <motion.div
                    key="welcome"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ y: "100vw" }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="z-20 fixed inset-0 flex items-center justify-center bg-red-400"
                >
                    <motion.h1>
                        welcome to show welcome presence or exit with logic page
                    </motion.h1>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Welcome;