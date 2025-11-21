import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolio';

const TypewriterText = ({ text, speed = 100 }) => {
    const [displayText, setDisplayText] = React.useState("");
    const [index, setIndex] = React.useState(0);

    React.useEffect(() => {
        if (index < text.length) {
            const timeout = setTimeout(() => {
                setDisplayText((prev) => prev + text[index]);
                setIndex(index + 1);
            }, speed);

            return () => clearTimeout(timeout);
        }
    }, [index, text, speed]);

    return <>{displayText}</>;
};

const Hero = () => {
    return (
        <section className="h-screen flex items-center justify-center relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-xl md:text-2xl text-blue-400 font-semibold mb-4">
                        Hello, I'm
                    </h2>
                    {/* <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                        {personalInfo.name}
                    </h1> */}
                    <motion.h1
                        className="text-5xl md:text-7xl font-bold text-white mb-6"
                        initial={{ opacity: 1 }}
                        animate={{ opacity: 1 }}
                    >
                        <span className="whitespace-nowrap">
                            <TypewriterText text={personalInfo.name} speed={110} />
                        </span>
                    </motion.h1>
                    <h3 className="text-2xl md:text-3xl text-gray-300 mb-8">
                        <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                            {personalInfo.role}
                        </span>
                    </h3>
                    <p className="text-gray-400 text-lg mb-8 max-w-lg">
                        {personalInfo.bio}
                    </p>
                    <div className="flex space-x-4">
                        <a
                            href="#projects"
                            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors"
                        >
                            View Work
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-3 border border-blue-600 text-blue-400 hover:bg-blue-600/10 rounded-full transition-colors"
                        >
                            Contact Me
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative hidden md:block"
                >
                    <div className="relative w-80 h-80 mx-auto">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                        <img
                            src="/enoch.jpg"
                            alt={personalInfo.name}
                            className="relative w-full h-full object-cover rounded-full border-4 border-white/10 shadow-2xl"
                        />
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50"
            >
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
                    <div className="w-1 h-1 bg-white rounded-full"></div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
