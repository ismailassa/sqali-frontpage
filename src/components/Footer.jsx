import React from "react";
import logo_svg_white from "../assets/sqali_logo_and_text_white.svg"

import { useNavigate } from "react-router";

const Navbar = () => {

    let navigate = useNavigate();

    function navigateTo(path) {
        navigate(path)
    }

    return (
        <footer className="bg-gray-950 text-white py-12 px-8" style={{ backgroundImage: 'linear-gradient(rgba(30, 30, 60, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 30, 60, 0.3) 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
            <div className="max-w-4xl mx-auto text-center">
                <div className="flex items-center justify-center mb-8">
                    <img src={logo_svg_white} alt="sqali logo" className="h-16 w-auto" />
                </div>

                <div className="flex justify-center gap-20 mb-8">
                    <a onClick={navigateTo.bind(null, "/")} className="hover:text-gray-300 transition poppins-regular">home</a>
                    {/* <a onClick={navigateTo.bind(null, "/contact")} className="hover:text-gray-300 transition poppins-regular">contact</a> */}
                </div>

                <p className="text-sm text-gray-400 poppins-regular">© 2025, sqali foundation</p>
            </div>
        </footer>

    )
}

export default Navbar;