import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Shield } from 'lucide-react';
import Button from '../common/Button';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Industries', path: '/industries' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="navbar">
            <div className="navbar__container">
                <Link to="/" className="navbar__logo" onClick={closeMenu}>
                    <Shield className="navbar__logo-icon" size={32} />
                    <span className="navbar__logo-text">SLN Night Eagels</span>
                </Link>

                {/* Desktop Menu */}
                <ul className="navbar__menu">
                    {navLinks.map((link) => (
                        <li key={link.name} className="navbar__item">
                            <Link
                                to={link.path}
                                className={`navbar__link ${location.pathname === link.path ? 'active' : ''}`}
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="navbar__cta">
                    <Button size="sm" onClick={() => window.location.href = '/contact'}>
                        Request a Call
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="navbar__toggle" onClick={toggleMenu}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`navbar__mobile-menu ${isOpen ? 'active' : ''}`}>
                <ul className="navbar__mobile-list">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link
                                to={link.path}
                                className="navbar__mobile-link"
                                onClick={closeMenu}
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                    <li style={{ marginTop: '1rem' }}>
                        <Button className="w-full" onClick={() => { closeMenu(); window.location.href = '/contact'; }}>
                            Request a Call
                        </Button>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
