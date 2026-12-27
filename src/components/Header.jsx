import { memo, useState } from "react";
import { FaCode, FaBars, FaTimes } from "react-icons/fa";
import "./Header.css";

const Header = () => {
    // Controls whether the mobile navigation menu is open.
    // false = closed | true = open
    const [menuOpen, setMenuOpen] = useState(false);

    // Opens or closes the mobile navigation menu
    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <header className="header">

            <div className="header-container">

                <a href="/" className="brand">
                    {/* Company logo icon */}
                    <FaCode className="brand-icon" />
                    {/* Company name and slogan */}
                    <div className="company-name">

                        <h1>
                            Angel<span>Code</span> Solutions
                        </h1>

                        <p>Innovative Software Solutions</p>

                    </div>

                </a>
                {/* ======================================
                    MOBILE MENU BUTTON
                ====================================== */}

                {/* Opens and closes the navigation menu */}
                <button
                    type="button"
                    className="menu-toggle"
                    onClick={toggleMenu}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>
                {/* ======================================
                    MAIN NAVIGATION MENU
                ====================================== */}

                {/* The active class displays the mobile menu */}
                <nav className={`navigation ${menuOpen ? "active" : ""}`}>
                     {/* Home Page */}
                    <a href="/" onClick={closeMenu}>
                        Home
                    </a>
                    {/* About Company Section */}
                    <a href="#about" onClick={closeMenu}>
                        About
                    </a>
                     {/* Services PDF - Opens in a new tab */}
                    <a
                        href="/documents/services.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeMenu}
                    >
                        Services
                    </a>
                    {/* Projects Section */}
                    <a href="#projects" onClick={closeMenu}>
                        Projects
                    </a>
                    {/* Portfolio Section */}
                    <a href="#portfolio" onClick={closeMenu}>
                        Portfolio
                    </a>
                    {/* Contact Section */}
                    <a href="#contact" onClick={closeMenu}>
                        Contact
                    </a>

                </nav>

            </div>

        </header>
    );
};

export default memo(Header);