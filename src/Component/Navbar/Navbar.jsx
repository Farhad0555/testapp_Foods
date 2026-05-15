"use client";
import Link from 'next/link';
import React from 'react';
import { usePathname } from 'next/navigation';
const Navbar = () => {
    const pathname = usePathname();
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        
                    </div>
                    <Link href={"/"}>Home</Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        <li>
                            <Link href='/users' className={pathname === "/users" ? "text-2xl bg-blue-100" : ""} >Users</Link>

                        </li>
                        <li>
                            <Link href='/food' className={pathname === "/food" ? "text-2xl bg-blue-100" : ""} >Foods</Link>

                        </li>

                        <li>
                            <Link href="/blogs" className={pathname === "/blogs" ? "text-2xl bg-blue-100" : ""}>Blog Data</Link>

                        </li>
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn">Food</a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;