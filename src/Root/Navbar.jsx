
import React, {  useState } from "react";

import { Twirl } from "hamburger-react";
import { Link, NavLink } from "react-router";
const Navbar = () => {
  const [humbur, setHumbur] = useState(false);

  const links = (
    <>
      <NavLink to="/Home">Home</NavLink>
      <NavLink to="/About">About</NavLink>
      <NavLink to="/">Add-Model</NavLink>
    </>
  );

  return (
    <div className="">
      <div
        className="text-white bg-pink-500 font-bold fixed top-0 left-0 z-10 shadow-2xl
      
      p-3 items-center  w-full flex justify-between h-16"
      >
        <div>
          <h2 className="sm:text-3xl md:text-2xl text-1xl   text-white font-bold">AI-Models</h2>
        </div>
        <nav className=" gap-4 hidden  md:flex sm:hidden">
          {links}
        </nav>
        <div className="flex  gap-5 items-center">
          
          <Link to="/register">
            <button className="bg-gradient-to-r from-[#632ee3]  to-[#9f62f2] px-4 p-1 font-semibold rounded-[4px] text-white">
              Register
            </button>
          </Link>
          <button onClick={() => setHumbur(!humbur)} className=" md:hidden ">
            <Twirl></Twirl>
          </button>
        </div>
      </div>
      <div
        className={`mt-18  pl-5 ${
          humbur ? "flex" : "hidden"
        }  text-2xl font-semibold gap-4 flex-col md:hidden`}
      >
        {links}
      </div>
    </div>
  );
};

export default Navbar;
