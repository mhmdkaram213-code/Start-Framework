import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    useEffect(() => {
        function handleScroll() {
            if (window.scrollY > 50) {
                setIsScrolled(true)
            } else {
                setIsScrolled(false)
            }
        }
        window.addEventListener("scroll", handleScroll)
        return () => {
            window.removeEventListener("scroll", handleScroll)
        }
    }, [])
    return (
        <nav className={`navbar-custom fixed-top fw-bold ${isScrolled ? 'navbar-small' : 'py-4'}`}>
            <div className="container d-flex justify-content-between align-items-center">
                <h2>
                    <Link className='navbar-brand' to=''>START FRAMEWORK</Link>
                </h2>
                <button className="menu-btn" onClick={() => setIsOpen(!isOpen)}>
                    <i className="fa-solid fa-bars"></i>
                </button>
                <ul className={`nav-links ${isOpen ? 'show' : ''}`}>
                    <li><NavLink to='about'>ABOUT</NavLink></li>
                    <li><NavLink to='portfolio'>PORTFOLIO</NavLink></li>
                    <li><NavLink to='contact'>CONTACT</NavLink></li>
                </ul>
            </div>
        </nav>
    )
}