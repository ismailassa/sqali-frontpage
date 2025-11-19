import React from 'react';
import Navbar from "../components/Navbar.jsx"
import Footer from "../components/Footer.jsx"

import backgroundImage from '../assets/background.png';
import sqali_foundation from '../assets/sqali_foundation.png';
import logo_svg from "../assets/sqali_logo_and_text.svg"
import logo_svg_white from "../assets/sqali_logo_and_text_white.svg"
import ai_icon from "../assets/ai_icon.svg";
import mobile_icon from "../assets/smartphone_icon.svg";
import web_icon from "../assets/www_icon.svg";

const HomePage = () => {
    return (
        <div className="w-full bg-white">
            {/* Navigation */}
            <Navbar />

            {/* Hero Section */}
            <section className="w-full flex justify-center items-center relative">
                <img src={backgroundImage} alt="Hero Background" className="h-full w-full" />
                <img src={sqali_foundation} alt="sqali foundation" className="absolute w-1/2" />
            </section>

            {/* Mission Section */}
            <section className="py-16 px-8 max-w-4xl mx-auto">
                <div className="flex items-center justify-center mb-8">
                    <img src={logo_svg} alt="sqali logo" className="h-16 w-auto" />
                </div>

                <h2 className="goldman-regular text-4xl md:text-5xl font-bold text-center my-8 text-gray-900">Our Smart Solutions Mission.</h2>

                <div className="my-8 text-gray-700">
                    <p className="text-sm poppins-regular">Our missions at sqali are:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm poppins-regular">
                        <li>Creating engaging videos that explain complex technologies to the public</li>
                        <li>Organizing events and workshops focused on the technologies we specialize in</li>
                        <li>Offering custom solutions that benefit individuals, society, and businesses</li>
                        <li>Developing software solutions for various sectors, with proceeds supporting our non-profit mission</li>
                    </ul>
                </div>
            </section>

            {/* Area of Interests Section */}
            <section className="py-16 px-8 bg-gray-900 text-white">
                <h2 className="goldman-regular text-4xl md:text-5xl font-bold text-center mb-8 text-white">Area Of Intrests</h2>

                <p className="poppins-regular text-center max-w-4xl mx-auto mb-12 text-sm text-gray-300">
                    We're driven by a genuine curiosity for the web, AI, mobile development, and system engineering. We love exploring
                    new ideas, experimenting with technologies, and constantly learning as we build. Whether we're tinkering with smart
                    devices, testing new AI models, or crafting seamless mobile experiences, we enjoy the process as much as the results.
                    For us, it's all about discovering what's possible—and having fun while doing it
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {/* AI Engineering Card */}
                    <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg p-8 text-center">
                        <div className="mb-4 flex justify-center">
                            <img src={ai_icon} alt="ai logo" className="h-16 w-auto" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">AI engineering</h3>
                        <p className="text-sm text-gray-300">We work in AI engineering, creating custom AI solutions for your needs</p>
                    </div>

                    {/* Mobile Development Card */}
                    <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg p-8 text-center">
                        <div className="mb-4 flex justify-center">
                            <img src={mobile_icon} alt="ai logo" className="h-16 w-auto" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Mobile development</h3>
                        <p className="text-sm text-gray-300">We handle full-cycle mobile development, from architecture and UI design to deployment and optimization.</p>
                    </div>

                    {/* Web Development Card */}
                    <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg p-8 text-center">
                        <div className="mb-4 flex justify-center">
                            <img src={web_icon} alt="ai logo" className="h-16 w-auto" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Web development</h3>
                        <p className="text-sm text-gray-300">We specialize in web development, delivering robust, scalable applications tailored to your business goals.</p>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-16 px-8 bg-white">
                <h2 className="goldman-regular text-4xl md:text-5xl font-bold text-center mb-8 ">Contact</h2>
                <p className="text-center text-lg poppins-regular">
                    For inquiries, collaborations, or just to say hello, feel free to reach out to us at <a href='mailto:contact@sqali.org' className='underline font-semibold'>contact@sqali.org</a>
                </p>
            </section>

            <Footer />
        </div>
    );
};

export default HomePage;