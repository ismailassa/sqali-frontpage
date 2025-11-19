import React from "react";
import { NavLink } from "react-router";
import logo_svg from "../assets/sqali_logo_and_text.svg"

const Navbar = () => {

    return (
        <nav className="flex items-center justify-between px-8 py-4 bg-white sticky top-0 shadow-md z-10">
            <div className="flex items-center">
                <img src={logo_svg} alt="sqali logo" className="h-12 w-auto" />
            </div>
            <div className="flex gap-4">
                <NavLink
                    className={"px-6 py-2 text-gray-900 rounded-md poppins-regular"}
                    to="/"
                    end>
                    Home
                </NavLink>
                {/* <NavLink
                    className={"px-6 py-2 text-gray-900 rounded-md poppins-regular"}
                    to="/contact"
                    end>
                    Contact
                </NavLink> */}
            </div>
        </nav >

    )
}

export default Navbar;