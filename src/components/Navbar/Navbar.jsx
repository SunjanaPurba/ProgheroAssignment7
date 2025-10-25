import React from 'react';

const Navbar = () => {
  return (
    <div>
            <div className="navbar bg-base-100 shadow-sm px-8">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><a>Home</a></li>
                        <li><a>FAQ</a></li>
                        <li><a>Changelog</a></li>
                        <li><a>Blog</a></li>
                        <li><a>Download</a></li>
                        <li><a>Contact</a></li>
                    </ul>
                </div>
                <div className="flex-1">
                    <div className='flex items-center'>
                        <img src="src\assets\logo.jpg" alt="" className='h-9' />
                        <a className="btn btn-ghost text-xl font-bold">CS-Ticket System</a>
                    </div>

                </div>
                <div className="flex-none hidden md:flex">
                    <ul className="menu menu-horizontal px-1">
                       <li><a>Home</a></li>
                        <li><a>FAQ</a></li>
                        <li><a>Changelog</a></li>
                        <li><a>Blog</a></li>
                        <li><a>Download</a></li>
                        <li><a>Contact</a></li> 
                    </ul>
                </div>
                <button className='btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white'>
                + New Ticket
                </button>
            </div>
        </div>
  );
};

export default Navbar;