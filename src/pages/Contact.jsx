import React from 'react';
import Navbar from "../components/Navbar.jsx"
import Footer from "../components/Footer.jsx"

const HomePage = () => {
    return (
        <div className="w-full bg-white">
            {/* Navigation */}
            <Navbar />
            <section className="w-full py-16 px-8 bg-gray-900 text-white h-[calc(100vh-348px)]">
                <h2 className="goldman-regular text-4xl md:text-5xl font-bold text-center mb-8 text-white">Contact</h2>

                <h3 className="poppins-regular text-center max-w-4xl mx-auto m-12 text-xl text-gray-300 ">
                    For inquiries, collaborations, or just to say hello, feel free to reach out to us at <a href='mailto:contact@sqali.org' className='underline'>contact@sqali.org</a>
                </h3>
            </section>
            <Footer />
        </div>
    );
};

export default HomePage;