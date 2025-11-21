import React from 'react';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const Footer = () => {
    return (
        <footer className="bg-black/50 backdrop-blur-md py-8 mt-20 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
                <p className="text-gray-400 text-sm">
                    © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
                </p>

                <div className="flex space-x-6 mt-4 md:mt-0">
                    <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                        <Github size={20} />
                    </a>
                    <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <a href={`mailto:${personalInfo.email}`} className="text-gray-400 hover:text-red-400 transition-colors">
                        <Mail size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
