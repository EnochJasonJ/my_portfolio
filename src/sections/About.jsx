import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section
            id="about"
            className="py-24 relative"
        >
            <div className="max-w-7xl mx-auto px-6">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
                        About Me
                    </h2>
                    <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-16 items-center">

                    {/* Large Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex justify-center"
                    >
                        <div className="relative group rounded  [750px]">
                            <img
                                src="/jason.jpg"
                                alt="Enoch Jason J"
                                className="rounded-3xl shadow-xl object-contain w-full max-h-[700px] transition duration-500 group-hover:scale-[1.01]"
                            />
                        </div>
                    </motion.div>

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <h3 className="text-3xl font-semibold text-white mb-6">
                            Passionate about AI & Full-Stack Development
                        </h3>

                        <p className="text-gray-300 mb-6 leading-relaxed text-lg">
                            I am currently pursuing my B.E in CSE (AIML) and working as an ML Intern at
                            <span className="text-blue-400"> Business Optima</span>, a US-based service company.
                            My focus is on building scalable AI-powered applications that deliver real impact.
                        </p>

                        <p className="text-gray-300 mb-6 leading-relaxed text-lg">
                            I develop full-stack solutions with beautiful UI, optimized backend logic, and
                            innovative AI integrations. Whether it's React, Django, or training ML models,
                            I bring creativity + problem solving to every project.
                        </p>

                        {/* Skill Cards */}
                        <div className="grid grid-cols-2 gap-6 mt-10">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="p-5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md shadow-lg transition duration-300"
                            >
                                <h4 className="text-xl font-bold text-blue-400 mb-1">Full Stack</h4>
                                <p className="text-gray-300 text-sm">React, Django, Flutter</p>
                            </motion.div>

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="p-5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md shadow-lg transition duration-300"
                            >
                                <h4 className="text-xl font-bold text-purple-400 mb-1">AI / ML</h4>
                                <p className="text-gray-300 text-sm">TensorFlow, PyTorch, GenAI</p>
                            </motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;