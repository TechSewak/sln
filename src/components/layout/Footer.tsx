import { Shield, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer__container">
                <div className="footer__grid">
                    {/* Brand Column */}
                    <div className="footer__col">
                        <div className="footer__logo">
                            <Shield className="footer__logo-icon" size={28} />
                            <span className="footer__logo-text">SLN Night Eagels</span>
                        </div>
                        <p className="footer__tagline">
                            YOUR SAFETY IS OUR PRIORITY.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer__col">
                        <h4 className="footer__heading">Quick Links</h4>
                        <ul className="footer__links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/services">Services</Link></li>
                            <li><Link to="/industries">Industries</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="footer__col">
                        <h4 className="footer__heading">Contact Us</h4>
                        <ul className="footer__contact">
                            <li>
                                <MapPin size={18} />
                                <span>Shop No.12, First Floor, Sarin Farm, Near Police Line, Gr. Noida, Gautam Buddha Nagar, 201306</span>
                            </li>
                            <li>
                                <Phone size={18} />
                                <span>+91 95600 13104</span>
                            </li>
                            <li>
                                <Phone size={18} />
                                <span>+91 88002 82279</span>
                            </li>
                            <li>
                                <Mail size={18} />
                                <span>slnnighteagels@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p>&copy; {new Date().getFullYear()} SLN Night Eagels Pvt. Ltd. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
